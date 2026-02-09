import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Honeypot check
        if (body.website_url) {
            return NextResponse.json({ success: true, message: "Received" });
        }

        // Prepare data for CRM (Housecall Pro)
        const leadData = {
            customer: {
                first_name: body.firstName,
                last_name: body.lastName,
                mobile_number: body.phone,
            },
            job: {
                description: `Service Request: ${body.serviceType}. Consent for SMS: ${body.marketingConsent ? 'Yes' : 'No'}`,
                scheduled_start: new Date().toISOString(),
            },
            source: 'Website Booking'
        };

        console.log("New Lead Received:", leadData);

        // CRM Integration
        const CRM_API_KEY = process.env.HOUSECALL_PRO_API_KEY;
        const CRM_ENDPOINT = process.env.HOUSECALL_PRO_API_ENDPOINT;

        if (CRM_API_KEY && CRM_ENDPOINT) {
            try {
                const crmResponse = await fetch(CRM_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${CRM_API_KEY}`
                    },
                    body: JSON.stringify(leadData)
                });

                if (!crmResponse.ok) {
                    console.error(`CRM Error: ${crmResponse.status} ${crmResponse.statusText}`);
                } else {
                    console.log("Lead successfully sent to CRM");
                }
            } catch (crmError) {
                console.error("CRM Connection Error:", crmError);
            }
        } else {
            console.warn("CRM Credentials not found in environment variables");
        }

        return NextResponse.json({
            success: true,
            message: "Request received. We will contact you shortly."
        }, { status: 200 });

    } catch (error) {
        console.error("Lead submission error:", error);
        return NextResponse.json({
            success: false,
            message: "Failed to process request."
        }, { status: 500 });
    }
}
