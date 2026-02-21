import { Phone, Mail, MapPin, Clock } from "lucide-react"
import Link from "next/link"
import { businessInfo, getPhoneLink, getEmailLink } from "@/lib/data/business-info"

const hoursOrder = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
]

const dayLabels: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
}

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-8">
      {/* Contact Details */}
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground">Contact Details</h2>

        <ul className="flex flex-col gap-5">
          {/* Phone */}
          <li className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Phone
              </span>
              <Link
                href={getPhoneLink()}
                className="font-medium text-foreground transition-colors hover:text-primary"
              >
                {businessInfo.phone}
              </Link>
            </div>
          </li>

          {/* Email */}
          <li className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Email
              </span>
              <Link
                href={getEmailLink()}
                className="font-medium text-foreground transition-colors hover:text-primary break-all"
              >
                {businessInfo.email}
              </Link>
            </div>
          </li>

          {/* Address */}
          <li className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Address
              </span>
              <address className="not-italic font-medium text-foreground leading-relaxed">
                {businessInfo.address.street}
                {businessInfo.address.area && (
                  <>
                    <br />
                    {businessInfo.address.area}
                  </>
                )}
                <br />
                {businessInfo.address.city}, {businessInfo.address.state}{" "}
                {businessInfo.address.zip}
              </address>
            </div>
          </li>
        </ul>
      </div>

      {/* Business Hours */}
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">Opening Hours</h2>
        </div>

        <ul className="flex flex-col gap-2">
          {hoursOrder.map((day) => {
            const hours = businessInfo.hours[day]
            const isClosed = hours === "Closed"
            return (
              <li
                key={day}
                className="flex items-center justify-between border-b border-border pb-2 last:border-0 last:pb-0"
              >
                <span className="text-sm font-medium text-foreground">
                  {dayLabels[day]}
                </span>
                <span
                  className={`text-sm ${
                    isClosed
                      ? "text-muted-foreground"
                      : "font-medium text-foreground"
                  }`}
                >
                  {hours}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
