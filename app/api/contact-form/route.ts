export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'  // avoid caching of GET in prod
export const revalidate = 0


import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

interface LeadData {
  name: string
  phone: string
  email?: string
  procedure?: string
  date?: string
  time?: string
  message?: string
  city?: string
  age?: string
  treatment?: string
  preferredDate?: string
  consent?: boolean
  source?: string
  formName?: string
}

/**
 * Send lead data to TeleCRM
 */
async function sendToTeleCRM(
  leadData: LeadData,
  formType: 'contact' | 'appointment' = 'contact'
) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)

  const endpoint = process.env.TELECRM_API_URL
  if (!endpoint) {
    throw new Error('TELECRM_API_URL environment variable is not set')
  }

  try {
    const telecrmPayload = {
      fields: {
        Id: '',
        name: leadData.name,
        email: leadData.email || '',
        phone: (leadData.phone || '').replace(/\D/g, ''),
        city_1: leadData.city || '',
        preferredtime: leadData.time || leadData.preferredDate || '',
        preferreddate: leadData.date || leadData.preferredDate || '',
        message: leadData.message || '',
        select_the_procedure: leadData.procedure || leadData.treatment || '',
        Country: '',
        LeadID: '',
        CreatedOn: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }),
        'Lead Stage': '',
        'Lead Status': 'new',
        'Lead Request Type': formType === 'appointment' ? 'appointment' : 'consultation',
        PageName: leadData.source || 'website-form',
        State: '',
        Age: leadData.age || '',
      },
      actions: [
        { type: 'SYSTEM_NOTE', text: `Lead Source: ${leadData.source || 'website-form'}` },
        { type: 'SYSTEM_NOTE', text: `Procedure: ${leadData.procedure || leadData.treatment || 'Not specified'}` },
        { type: 'SYSTEM_NOTE', text: `Preferred Date: ${leadData.date || leadData.preferredDate || 'Not specified'}` },
        { type: 'SYSTEM_NOTE', text: `Age: ${leadData.age || 'Not specified'}` },
        { type: 'SYSTEM_NOTE', text: `Consent Given: ${leadData.consent ? 'Yes' : 'No'}` },
        { type: 'SYSTEM_NOTE', text: `Form Type: ${formType === 'appointment' ? 'Appointment Booking' : 'Contact Form'}` },
      ],
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.TELECRM_API_KEY}`,
        'X-Client-ID': 'nextjs-website-integration',
        Accept: 'application/json',
      },
      body: JSON.stringify(telecrmPayload),
      signal: controller.signal,
    })

    if (response.status === 204) {
      clearTimeout(timeout)
      return { status: 'success', message: 'Lead created (204 No Content)' }
    }

    const responseText = await response.text()

    // Guard against HTML responses
    if (
      responseText.trim().startsWith('<!DOCTYPE') ||
      responseText.trim().startsWith('<html') ||
      responseText.includes('<!DOCTYPE html>')
    ) {
      throw new Error('TeleCRM returned HTML response instead of JSON')
    }

    const data = responseText ? JSON.parse(responseText) : {}
    if (!response.ok) {
      throw new Error(data?.message || `HTTP ${response.status} from TeleCRM`)
    }

    clearTimeout(timeout)
    return data
  } catch (err) {
    clearTimeout(timeout)
    throw err instanceof Error ? err : new Error(String(err))
  }
}

/**
 * POST: Create a Lead or Appointment + push to TeleCRM
 */
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Validate required fields
    if (!data?.name || !data?.phone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, phone' },
        { status: 400 }
      )
    }

    const isAppointmentForm =
      data.formName === 'appointment-booking' || Boolean(data.treatment)

    let savedRecord:
      | { id: string }
      | undefined
    let telecrmResponse: any = null

    if (isAppointmentForm) {
      // Save Appointment to FormSubmission (snake_case table via @@map)
      savedRecord = await prisma.formSubmission.create({
        data: {
          name: data.name,
          email: data.email || '',
          phone: data.phone,
          date: data.date || data.preferredDate || '',
          treatment: data.treatment || data.procedure || '',
          source: data.source || 'website-form',
          formName: data.formName || 'appointment-booking',
          consent: data.consent !== false,
        },
      })

      telecrmResponse = await sendToTeleCRM(data, 'appointment')
    } else {
      // Save general Contact to Lead
      savedRecord = await prisma.lead.create({
        data: {
          name: data.name,
          phone: data.phone,
          email: data.email || '',
          treatment: data.treatment || data.procedure || '',
          message: data.message || '',
          city: data.city || '',
          age: data.age || '',
          consent: data.consent !== false,
          source: data.source || 'website-form',
          formName: data.formName || 'contact-form',
          status: 'New', // Prisma enum LeadStatus.New
        },
      })

      telecrmResponse = await sendToTeleCRM(data, 'contact')
    }

    // Update TeleCRM sync flags if an id is present in response
    if (telecrmResponse && telecrmResponse.id) {
      if (isAppointmentForm) {
        await prisma.formSubmission.update({
          where: { id: savedRecord!.id },
          data: { telecrmSynced: true, telecrmId: telecrmResponse.id },
        })
      } else {
        await prisma.lead.update({
          where: { id: savedRecord!.id },
          data: { telecrmSynced: true, telecrmId: telecrmResponse.id },
        })
      }
    }

    return NextResponse.json(
      {
        success: true,
        recordId: savedRecord!.id,
        telecrmResponse,
        formType: isAppointmentForm ? 'appointment' : 'contact',
        timestamp: new Date().toISOString(),
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Form submission error:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process form submission',
        details: error instanceof Error ? error.message : 'Unknown error',
        referenceId: `ERR-${Date.now()}`,
      },
      { status: 500 }
    )
  }
}

/**
 * GET: Return all leads + appointment submissions in a unified shape for the dashboard
 */
export async function GET() {
  try {
    const [leads, formSubmissions] = await Promise.all([
      prisma.lead.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.formSubmission.findMany({ orderBy: { createdAt: 'desc' } }),
    ])

    // Map appointment submissions to the same shape the UI expects
    const appointmentLeads = formSubmissions.map((s) => ({
      id: s.id,
      name: s.name,
      phone: s.phone,
      email: s.email || '',
      treatment: s.treatment || '',
      procedure: s.treatment || '',
      message: `Appointment booking for ${s.treatment || 'treatment'}${s.date ? ` on ${s.date}` : ''}`,
      city: '',
      age: '',
      consent: s.consent,
      source: s.source || 'website-form',
      formName: s.formName || 'appointment-booking',
      status: 'new' as const, // UI expects lower-case status
      telecrmSynced: s.telecrmSynced,
      telecrmId: s.telecrmId || '',
      createdAt: s.createdAt.toISOString(),
      updatedAt: s.updatedAt.toISOString(),
    }))

    // Normalize Lead enum → lower-case for UI union type
    const contactLeads = leads.map((l) => ({
      id: l.id,
      name: l.name,
      phone: l.phone,
      email: l.email || '',
      treatment: l.treatment || '',
      procedure: l.procedure || '',
      message: l.message || '',
      city: l.city || '',
      age: l.age || '',
      consent: l.consent,
      source: l.source || 'website-form',
      formName: l.formName || 'contact-form',
      status: String(l.status).toLowerCase() as 'new' | 'contacted' | 'scheduled' | 'converted' | 'lost',
      telecrmSynced: l.telecrmSynced,
      telecrmId: l.telecrmId || '',
      createdAt: l.createdAt.toISOString(),
      updatedAt: l.updatedAt.toISOString(),
    }))

    const allLeads = [...contactLeads, ...appointmentLeads]

    return NextResponse.json({
      success: true,
      leads: allLeads,
      count: allLeads.length,
    })
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leads', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
