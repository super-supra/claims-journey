/*
 * Content Schema: LOB x Claim Type x Stage x Tab
 *
 * Lookup order (3-tier fallback):
 *   1. Specific:  lob + claimType + stage
 *   2. LOB-level: lob + stage  (claimType = "_default")
 *   3. Universal: lob = "_default" + stage
 */

const CONTENT_SCHEMA = {

    /* =================================================================
       AUTO (CAR / FOUR-WHEELER)
       ================================================================= */
    auto: {
        accident: {
            filed: {
                sectionTitle: "Getting started",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your claim has been registered",
                        body: "We've received your accident claim and assigned it a unique ID. Our team is doing an initial review to ensure all the basic details are in order.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Gather your documents",
                        body: null,
                        steps: [
                            "Take clear photos of the damage from multiple angles",
                            "Get a copy of the FIR (if applicable)",
                            "Collect the repair estimate from an authorised garage",
                            "Upload everything through the app"
                        ],
                        callout: "The faster you submit documents, the faster we can process your claim."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "What counts as an accident claim?",
                        body: "An accident claim covers damage to your vehicle from collisions, whether with another vehicle, an object, or a single-car incident. It also covers damage from potholes and road hazards if covered under your policy.",
                        steps: null,
                        callout: "Third-party claims (damage to someone else's vehicle) follow a different process — reach out if you need help with that."
                    }
                ]
            },
            documents: {
                sectionTitle: "Documents submitted",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "We're reviewing your documents",
                        body: "Our team has received your uploaded documents and is verifying them against your policy details. This includes checking photo quality, report completeness, and coverage eligibility.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "A surveyor will be assigned",
                        body: "Once documents are verified, we'll assign a certified surveyor to assess the damage in person.",
                        steps: [
                            "A surveyor will be assigned within 48 hours",
                            "They'll contact you to schedule a visit",
                            "Keep your vehicle accessible for inspection"
                        ],
                        callout: null
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Tips for smooth document processing",
                        body: "Ensure photos are well-lit and show the full extent of damage. If you have a police report or FIR, include it even if not strictly required — it speeds up processing.",
                        steps: null,
                        callout: "Missing a document? You can upload additional files anytime from this screen."
                    }
                ]
            },
            review: {
                sectionTitle: "Understanding your claim",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your claim is being reviewed",
                        body: "Our claims team has received all your documents and is currently assessing the damage reported in your accident claim. A dedicated claims handler has been assigned to your case.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Preparing for the survey",
                        body: null,
                        steps: [
                            "A surveyor will be assigned within 48 hours",
                            "They'll contact you to schedule a visit",
                            "The survey typically takes 30-45 minutes",
                            "Keep your vehicle accessible for inspection"
                        ],
                        callout: "Don't get your vehicle repaired before the survey — it may affect your settlement."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "How your settlement is calculated",
                        body: "Your settlement amount is based on the surveyor's damage assessment, your policy's coverage limits, and any applicable deductible. ACKO settles based on actual repair costs, not depreciated values.",
                        steps: null,
                        callout: "If you disagree with the assessment, you can request a re-evaluation — we'll walk you through how."
                    }
                ]
            },
            survey: {
                sectionTitle: "Survey in progress",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "A surveyor is assessing your vehicle",
                        body: "A certified surveyor has been assigned to inspect the damage to your vehicle. They will document the extent of damage and estimate the repair costs.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "After the survey",
                        body: null,
                        steps: [
                            "The surveyor submits a detailed assessment report",
                            "Our team reviews the report (usually within 2 days)",
                            "You'll receive the settlement offer",
                            "Once approved, the amount is transferred to your account"
                        ],
                        callout: null
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "What the surveyor checks",
                        body: "The surveyor examines the damage, verifies it matches your claim description, checks for pre-existing damage, and estimates repair costs based on authorised service centre rates.",
                        steps: null,
                        callout: "Be present during the survey if possible — you can point out damage that might not be immediately visible."
                    }
                ]
            },
            settlement: {
                sectionTitle: "Settlement",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your settlement is being processed",
                        body: "Great news — your claim has been approved. The settlement amount has been finalised and is being processed for payout.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Receiving your payout",
                        body: null,
                        steps: [
                            "Settlement amount is credited within 5-7 business days",
                            "You'll receive an SMS and email confirmation",
                            "You can now proceed with vehicle repairs"
                        ],
                        callout: "Choose an authorised network garage for cashless repairs, or any garage for reimbursement."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Understanding your settlement amount",
                        body: "The settlement may differ from your initial claim amount after adjustments for deductibles, depreciation on certain parts (as per policy terms), and applicable taxes. Your settlement letter has the full breakdown.",
                        steps: null,
                        callout: "Keep all repair bills — you may need them for future reference or if you have further queries."
                    }
                ]
            }
        },

        theft: {
            filed: {
                sectionTitle: "Theft claim registered",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your theft claim has been registered",
                        body: "We've received your vehicle theft report. Our team will begin verification immediately. This is a high-priority claim type.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Critical documents needed",
                        body: null,
                        steps: [
                            "File an FIR at your nearest police station immediately",
                            "Submit FIR copy, RC book, and all vehicle keys",
                            "Provide a non-traceable certificate from police (after 30 days)",
                            "Transfer vehicle ownership to the insurer"
                        ],
                        callout: "Theft claims require an FIR — this is non-negotiable for processing."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "How theft claims are settled",
                        body: "Theft claims are settled at the Insured Declared Value (IDV) of your vehicle minus any applicable deductible. The IDV is the current market value agreed upon at policy inception.",
                        steps: null,
                        callout: "If your vehicle is recovered before settlement, the claim converts to a damage claim for any harm sustained."
                    }
                ]
            }
        },

        _default: {
            filed: {
                sectionTitle: "Getting started",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your claim has been registered",
                        body: "We've received your claim and our team is reviewing the initial details. You'll be updated at every step.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Prepare your documents",
                        body: null,
                        steps: [
                            "Gather photos and evidence of the incident",
                            "Collect relevant bills and receipts",
                            "Upload everything through the app"
                        ],
                        callout: "Quick document submission speeds up your claim processing."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Claim processing timeline",
                        body: "Most auto claims are processed within 7-15 business days, depending on complexity. You'll be notified of any delays.",
                        steps: null,
                        callout: null
                    }
                ]
            }
        }
    },

    /* =================================================================
       HEALTH
       ================================================================= */
    health: {
        cashless: {
            filed: {
                sectionTitle: "Pre-authorisation",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Pre-authorisation request sent",
                        body: "Your cashless hospitalisation request has been sent to the hospital's TPA desk. Our team is verifying your policy eligibility and the treatment details.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Approval process",
                        body: null,
                        steps: [
                            "Pre-auth approval typically takes 2-4 hours",
                            "The hospital will be notified directly",
                            "You may need to pay only the non-covered amount"
                        ],
                        callout: "For emergencies, pre-auth can be expedited. Inform the hospital that you have ACKO insurance."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Cashless vs. reimbursement",
                        body: "With cashless, ACKO pays the hospital directly for covered expenses. You only pay the deductible and any items not covered by your policy (like personal comfort items).",
                        steps: null,
                        callout: "If cashless isn't available at your hospital, you can always opt for reimbursement later."
                    }
                ]
            }
        },

        _default: {
            filed: {
                sectionTitle: "Claim submitted",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your health claim is being processed",
                        body: "We've received your claim details and medical documents. Our health claims team is reviewing your submission.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Complete your documentation",
                        body: null,
                        steps: [
                            "Upload discharge summary and final hospital bill",
                            "Include all pharmacy and lab test receipts",
                            "Submit doctor's prescription and treatment notes"
                        ],
                        callout: "Original bills are required for reimbursement claims. Keep them safe."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Understanding your coverage",
                        body: "Your health policy covers hospitalisation expenses including room rent (up to your plan's limits), surgery costs, pre and post hospitalisation expenses (typically 30/60 days), and ambulance charges.",
                        steps: null,
                        callout: "Day-care procedures (less than 24h hospitalisation) are also covered for listed treatments."
                    }
                ]
            }
        }
    },

    /* =================================================================
       TRAVEL
       ================================================================= */
    travel: {
        _default: {
            filed: {
                sectionTitle: "Claim submitted",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your travel claim is being reviewed",
                        body: "We've received your travel insurance claim. Our team is verifying the details against your policy coverage and travel dates.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Documents you'll need",
                        body: null,
                        steps: [
                            "Upload boarding passes and travel itinerary",
                            "Provide receipts for any expenses incurred",
                            "Include medical reports (for medical claims)",
                            "Submit airline communication (for delay/cancellation)"
                        ],
                        callout: null
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Travel claim coverage",
                        body: "Your travel policy covers medical emergencies abroad, trip cancellations, baggage loss/delay, and flight delays beyond the specified waiting period. Check your policy document for specific limits.",
                        steps: null,
                        callout: "For medical emergencies abroad, contact our 24/7 assistance helpline for immediate support."
                    }
                ]
            }
        }
    },

    /* =================================================================
       TWO-WHEELER
       ================================================================= */
    twowheeler: {
        _default: {
            filed: {
                sectionTitle: "Getting started",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your two-wheeler claim has been filed",
                        body: "We've received your claim for your two-wheeler. Our team is reviewing the initial details and will guide you through the next steps.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Submit your documents",
                        body: null,
                        steps: [
                            "Take clear photos of the damage",
                            "Get an FIR if applicable (theft/major accident)",
                            "Get a repair estimate from a service centre",
                            "Upload documents through the app"
                        ],
                        callout: "Two-wheeler claims are typically processed faster than car claims."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Your two-wheeler coverage",
                        body: "Your policy covers damage from accidents, natural disasters, theft, and fire. Third-party liability is covered as required by law. Personal accident cover for the rider is included.",
                        steps: null,
                        callout: null
                    }
                ]
            }
        }
    },

    /* =================================================================
       UNIVERSAL FALLBACK
       ================================================================= */
    _default: {
        _default: {
            filed: {
                sectionTitle: "Claim submitted",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your claim has been registered",
                        body: "We've received your claim and our team is reviewing the initial details.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Next steps",
                        body: null,
                        steps: [
                            "Upload supporting documents",
                            "Our team will review your claim",
                            "You'll be notified of the outcome"
                        ],
                        callout: null
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Claims processing",
                        body: "Most claims are processed within 7-15 business days. You'll receive updates at every stage through the app and via SMS.",
                        steps: null,
                        callout: "Have questions? Use the 'Chat with us' button to speak with your claims handler."
                    }
                ]
            },
            documents: {
                sectionTitle: "Documents submitted",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "We're reviewing your documents",
                        body: "Our team has received your documents and is verifying them against your policy details and claim information.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "What happens after review",
                        body: null,
                        steps: [
                            "Document verification takes 1-3 business days",
                            "We may reach out if additional documents are needed",
                            "Once verified, your claim moves to assessment"
                        ],
                        callout: null
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Speeding up your claim",
                        body: "Complete and clear documentation is the single biggest factor in fast claim processing. Ensure all documents are legible and all required items are uploaded.",
                        steps: null,
                        callout: "You can upload additional documents anytime if you missed something."
                    }
                ]
            },
            review: {
                sectionTitle: "Under review",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your claim is being assessed",
                        body: "A claims handler is evaluating your claim based on the documents and information provided. This includes verifying coverage and assessing the claim amount.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Assessment outcome",
                        body: null,
                        steps: [
                            "Review typically takes 3-5 business days",
                            "You may be contacted for clarifications",
                            "A settlement offer will be made upon approval"
                        ],
                        callout: null
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "The review process",
                        body: "During review, we check your claim against your policy terms, verify the incident details, and calculate the eligible settlement amount based on your coverage.",
                        steps: null,
                        callout: "Respond promptly to any information requests — delays in response can slow down your claim."
                    }
                ]
            },
            survey: {
                sectionTitle: "Survey stage",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Physical assessment in progress",
                        body: "A certified surveyor has been assigned to inspect and assess the damage. They will provide a detailed report that helps determine your settlement.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "After the survey",
                        body: null,
                        steps: [
                            "Surveyor submits the assessment report",
                            "Our team reviews the report",
                            "Settlement amount is finalised"
                        ],
                        callout: "Be available when the surveyor visits and point out all damage areas."
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "About the survey process",
                        body: "The survey is a standard part of claims assessment. The surveyor is an independent professional who documents the damage, verifies it against your claim, and estimates repair costs.",
                        steps: null,
                        callout: null
                    }
                ]
            },
            settlement: {
                sectionTitle: "Settlement",
                tabs: [
                    {
                        id: "whats_happening",
                        label: "What's happening",
                        heading: "Your settlement is being processed",
                        body: "Your claim has been approved and the settlement amount has been finalised. The payout is being processed.",
                        steps: null,
                        callout: null
                    },
                    {
                        id: "whats_next",
                        label: "What's next",
                        heading: "Receiving your payout",
                        body: null,
                        steps: [
                            "Amount will be credited within 5-7 business days",
                            "You'll receive confirmation via SMS and email",
                            "A settlement letter will be available in the app"
                        ],
                        callout: null
                    },
                    {
                        id: "good_to_know",
                        label: "Good to know",
                        heading: "Your settlement explained",
                        body: "The settlement amount reflects the assessed damage minus your policy deductible and any applicable depreciation. A detailed breakdown is available in your settlement letter.",
                        steps: null,
                        callout: "Keep all repair receipts — they may be needed for future reference."
                    }
                ]
            }
        }
    }
};

/* =================================================================
   INACTIVE CONTENT SCHEMA: PRE-CLAIM EDUCATION
   Per-policy "What & How" of claim types the user can file.
   Drives the No Active Claims state.
   ================================================================= */

const INACTIVE_CONTENT_SCHEMA = {
    auto: {
        lobLabel: "Motor Insurance",
        claimTypes: [
            {
                id: "accident",
                label: "Accident Claim",
                iconStyle: "default",
                description: "Covers damage to your vehicle from collisions — whether with another vehicle, an object, or a single-car incident.",
                steps: [
                    "Report the accident and file your claim",
                    "Upload photos of damage + FIR (if needed)",
                    "Surveyor inspects the vehicle",
                    "Settlement based on actual repair costs"
                ],
                faqs: [
                    {
                        q: "Do I need an FIR for every accident?",
                        a: "Not always. FIR is needed for major accidents, third-party injuries, or theft. For minor damage, photos and a self-declaration are sufficient."
                    },
                    {
                        q: "Can I choose my own garage?",
                        a: "Yes. Use a network garage for cashless repairs, or any garage for reimbursement."
                    },
                    {
                        q: "How long does settlement take?",
                        a: "Typically 7-15 business days after survey completion. Cashless repairs at network garages are faster."
                    }
                ],
                goodToKnow: "Third-party claims (damage to someone else's vehicle) follow a different process — reach out if you need help."
            },
            {
                id: "theft",
                label: "Theft Claim",
                iconStyle: "warn",
                description: "Covers complete vehicle theft. Settled at your policy's Insured Declared Value (IDV).",
                steps: [
                    "File FIR at the nearest police station immediately",
                    "Submit FIR copy, RC book, and all vehicle keys",
                    "Provide a non-traceable certificate (after 30 days)",
                    "Settlement at IDV minus deductible"
                ],
                faqs: [
                    {
                        q: "What if my car is recovered later?",
                        a: "If recovered before settlement, the claim converts to a damage claim. If after, you'll need to return the settlement amount."
                    },
                    {
                        q: "What documents do I need for a theft claim?",
                        a: "FIR copy, original RC book, all sets of vehicle keys, non-traceable certificate from police (after 30 days), and policy document."
                    }
                ],
                goodToKnow: "Report theft within 24 hours. Delayed reporting can complicate your claim."
            },
            {
                id: "parts_theft",
                label: "Parts Theft",
                iconStyle: "success",
                description: "Covers theft of accessories or parts — side mirrors, alloy wheels, infotainment systems, etc.",
                steps: [
                    "Report the theft and file an FIR",
                    "Upload photos showing missing parts",
                    "Our team assesses based on part value",
                    "Settlement covers replacement cost"
                ],
                faqs: [
                    {
                        q: "Is parts theft covered under basic policy?",
                        a: "Parts theft is covered only if you have a comprehensive policy. Check your policy document or ask us."
                    }
                ],
                goodToKnow: "Document your vehicle's accessories with photos when you buy them — it speeds up claims if needed."
            }
        ]
    },

    health: {
        lobLabel: "Health Insurance",
        claimTypes: [
            {
                id: "cashless",
                label: "Cashless Hospitalisation",
                iconStyle: "default",
                description: "Get treated at a network hospital without paying upfront. ACKO settles directly with the hospital.",
                steps: [
                    "Choose a network hospital and show your ACKO e-card",
                    "Hospital sends pre-authorisation request",
                    "Approval in 2-4 hours (faster for emergencies)",
                    "Pay only the non-covered amount at discharge"
                ],
                faqs: [
                    {
                        q: "What if the hospital isn't in the network?",
                        a: "You can still get treated and claim reimbursement afterwards. Keep all original bills."
                    },
                    {
                        q: "Is pre-authorisation always needed?",
                        a: "For planned hospitalisations, yes. For emergencies, you can get treated first and initiate pre-auth within 24 hours."
                    }
                ],
                goodToKnow: "Download your ACKO e-card before you need it — it's available in the app under your policy details."
            },
            {
                id: "reimbursement",
                label: "Reimbursement Claim",
                iconStyle: "success",
                description: "Pay at the hospital, then submit bills to get reimbursed for covered expenses.",
                steps: [
                    "Get treated and collect all original bills",
                    "Submit discharge summary + itemised bills",
                    "Our team verifies and processes the claim",
                    "Reimbursement credited within 7-10 days"
                ],
                faqs: [
                    {
                        q: "What bills do I need to keep?",
                        a: "Hospital bill (itemised), discharge summary, doctor's prescription, pharmacy bills, diagnostic reports, and ambulance receipt if applicable."
                    }
                ],
                goodToKnow: "Submit claims within 15 days of discharge. Original bills are mandatory — photocopies won't be accepted."
            }
        ]
    },

    travel: {
        lobLabel: "Travel Insurance",
        claimTypes: [
            {
                id: "medical_emergency",
                label: "Medical Emergency",
                iconStyle: "default",
                description: "Covers emergency medical treatment abroad including hospitalisation, doctor visits, and emergency evacuation.",
                steps: [
                    "Contact ACKO's 24/7 assistance helpline",
                    "Get treated — we'll coordinate with the hospital",
                    "Collect all medical bills and reports",
                    "Submit claim with medical documentation"
                ],
                faqs: [
                    {
                        q: "What's the emergency helpline number?",
                        a: "Check your policy document or the ACKO app for the 24/7 international assistance number."
                    }
                ],
                goodToKnow: "Always carry a printed copy of your policy when travelling internationally."
            },
            {
                id: "trip_cancellation",
                label: "Trip Cancellation",
                iconStyle: "warn",
                description: "Covers non-refundable expenses if you need to cancel your trip due to covered reasons.",
                steps: [
                    "Notify ACKO as soon as you know you need to cancel",
                    "Cancel bookings through the original provider",
                    "Collect cancellation confirmations and receipts",
                    "Submit claim with supporting evidence"
                ],
                faqs: [
                    {
                        q: "What counts as a valid cancellation reason?",
                        a: "Medical emergencies, natural disasters, visa rejection, and other reasons specified in your policy. Voluntary cancellations are not covered."
                    }
                ],
                goodToKnow: "File cancellation claims within 7 days of the cancellation event for fastest processing."
            },
            {
                id: "baggage_loss",
                label: "Baggage Loss / Delay",
                iconStyle: "success",
                description: "Covers loss, theft, or delayed baggage during your trip. Includes essential purchases during delay.",
                steps: [
                    "Report to airline and get a Property Irregularity Report (PIR)",
                    "File a police report if theft is involved",
                    "Keep receipts for any essential purchases",
                    "Submit claim with all documentation"
                ],
                faqs: [
                    {
                        q: "How long must baggage be delayed to claim?",
                        a: "Typically 12+ hours. Check your policy for the exact waiting period. You can claim for essential purchases made during the delay."
                    }
                ],
                goodToKnow: "Keep high-value items in your carry-on. Checked baggage claims have per-item limits."
            }
        ]
    },

    twowheeler: {
        lobLabel: "Two-Wheeler Insurance",
        claimTypes: [
            {
                id: "accident",
                label: "Accident Claim",
                iconStyle: "default",
                description: "Covers damage from collisions, falls, and road accidents. Includes both own damage and third-party liability.",
                steps: [
                    "Report the accident and file your claim",
                    "Upload photos of the damage",
                    "Get an FIR if it's a major accident",
                    "Settlement based on repair costs or IDV"
                ],
                faqs: [
                    {
                        q: "Does my policy cover pillion rider injuries?",
                        a: "Third-party liability covers pillion injuries. Personal accident cover for the owner-driver is mandatory. Additional PA cover can be added."
                    }
                ],
                goodToKnow: "Two-wheeler claims are typically processed faster than car claims due to simpler damage assessment."
            },
            {
                id: "theft",
                label: "Theft Claim",
                iconStyle: "warn",
                description: "Covers complete vehicle theft. Requires FIR and non-traceable certificate from police.",
                steps: [
                    "File FIR immediately at the nearest police station",
                    "Submit FIR, RC book, and all keys to ACKO",
                    "Obtain non-traceable certificate after 30 days",
                    "Settlement at IDV minus deductible"
                ],
                faqs: [
                    {
                        q: "What's the IDV of my two-wheeler?",
                        a: "IDV is the current market value of your vehicle. It decreases with age. Check your policy document for the exact amount."
                    }
                ],
                goodToKnow: "Always park in well-lit areas and use a steering/disc lock. Prevention is the best policy."
            }
        ]
    }
};

/**
 * Get inactive content for a given LOB.
 * Returns the full LOB education object.
 */
function getInactiveContent(lob) {
    return INACTIVE_CONTENT_SCHEMA[lob] || null;
}

/**
 * Look up content for a given LOB, claim type, and stage.
 * Falls back through 3 tiers: specific → LOB default → universal default.
 */
function getContent(lob, claimType, stage) {
    const lobData = CONTENT_SCHEMA[lob] || CONTENT_SCHEMA._default;
    const typeData = lobData[claimType] || lobData._default || CONTENT_SCHEMA._default._default;
    const stageData = typeData[stage] || CONTENT_SCHEMA._default._default[stage];
    return stageData || null;
}
