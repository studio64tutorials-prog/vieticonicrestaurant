import { MapPin, Clock, Phone, Mail, Navigation } from "lucide-react@0.487.0";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { GENERAL_HOURS, BRUNCH_HOURS, DINNER_HOURS, getStatus } from "./utils/hours";
import { useEffect, useState } from "react";
import { cn } from "../ui/utils";

export function LocationHours() {
  const [status, setStatus] = useState<{ status: string; message: string } | null>(null);
  
  useEffect(() => {
    setStatus(getStatus());
  }, []);

  return (
    <section id="contact" className="py-24 bg-[var(--bg-cream)]">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Visit Us
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
            We'd love to serve you at our Hawthorne location. 
            Drop by for dine-in or call ahead for takeaway.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Google Maps Embed */}
            <div className="relative order-2 lg:order-1 h-full flex flex-col">
              <div className="flex-grow aspect-video lg:aspect-auto rounded-2xl overflow-hidden shadow-sm border border-[var(--brand-dark)]/5 bg-white">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3540.2926758289!2d153.05710677615744!3d-27.466906876319775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b915900411b71ef%3A0xe19af36a5316e6d0!2sViet%20Iconic!5e0!3m2!1sen!2sau!4v1733257600000!5m2!1sen!2sau"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(0.2) contrast(1.1)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Viet Iconic Location"
                />
              </div>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=-27.4669068,153.0592957"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center w-full gap-2 text-[var(--brand-dark)] border border-[var(--brand-dark)]/20 hover:bg-[var(--brand-dark)] hover:text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                <Navigation className="w-5 h-5" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Contact Info & Hours */}
            <div className="space-y-12 order-1 lg:order-2">
              {/* Hours */}
              <div className="relative">
                <div className="flex items-start gap-4 mb-6">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-gold)]/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="w-5 h-5 text-[var(--brand-gold)]" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[var(--brand-dark)] mb-2 flex items-center gap-3">
                      Opening Hours
                      {status && (
                        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border", 
                          status.status === "Open" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : 
                          status.status.includes("Soon") ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-red-50 text-red-700 border-red-200"
                        )}>
                          <span className={cn("w-1.5 h-1.5 rounded-full", 
                            status.status === "Open" ? "bg-emerald-500 animate-pulse" : 
                            status.status.includes("Soon") ? "bg-amber-500" : "bg-red-500"
                          )} />
                          {status.status === "Open" ? "Open Now" : status.status}
                        </span>
                      )}
                    </h3>
                    
                    {/* Tabs for different schedules */}
                    <Tabs defaultValue="general" className="mt-4">
                      <TabsList className="flex w-full bg-transparent border-b border-[var(--brand-gold)]/20 p-0 h-auto rounded-none justify-start gap-6">
                        <TabsTrigger 
                          value="general" 
                          className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[var(--brand-dark)] data-[state=active]:text-[var(--brand-dark)] text-[var(--text-muted)] rounded-none px-0 py-2 text-sm font-medium hover:text-[var(--brand-dark)] transition-colors"
                        >
                          General
                        </TabsTrigger>
                        <TabsTrigger 
                          value="brunch" 
                          className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[var(--brand-dark)] data-[state=active]:text-[var(--brand-dark)] text-[var(--text-muted)] rounded-none px-0 py-2 text-sm font-medium hover:text-[var(--brand-dark)] transition-colors"
                        >
                          Brunch
                        </TabsTrigger>
                        <TabsTrigger 
                          value="dinner" 
                          className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[var(--brand-dark)] data-[state=active]:text-[var(--brand-dark)] text-[var(--text-muted)] rounded-none px-0 py-2 text-sm font-medium hover:text-[var(--brand-dark)] transition-colors"
                        >
                          Dinner
                        </TabsTrigger>
                      </TabsList>
                      
                      <div className="mt-4">
                        <TabsContent value="general" className="animate-in fade-in-50 duration-300 m-0">
                          <ScheduleList hours={GENERAL_HOURS} />
                        </TabsContent>
                        <TabsContent value="brunch" className="animate-in fade-in-50 duration-300 m-0">
                          <ScheduleList hours={BRUNCH_HOURS} />
                        </TabsContent>
                        <TabsContent value="dinner" className="animate-in fade-in-50 duration-300 m-0">
                          <ScheduleList hours={DINNER_HOURS} />
                        </TabsContent>
                      </div>
                    </Tabs>
                    
                    <div className="mt-4">
                      <p className="text-xs text-[var(--text-muted)] italic">
                        * Hours may vary on public holidays.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full h-px bg-[var(--brand-gold)]/20" />

              {/* Contact Details */}
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-dark)]/5 flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-[var(--brand-dark)]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[var(--brand-dark)] mb-1 text-sm">Location</h4>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      134 Hawthorne Road<br />
                      Hawthorne QLD 4171
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-dark)]/5 flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone className="w-5 h-5 text-[var(--brand-dark)]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[var(--brand-dark)] mb-1 text-sm">Phone</h4>
                    <a 
                      href="tel:0466634567" 
                      className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-dark)] transition-colors"
                    >
                      0466 634 567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-dark)]/5 flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail className="w-5 h-5 text-[var(--brand-dark)]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[var(--brand-dark)] mb-1 text-sm">Email</h4>
                    <a 
                      href="mailto:Vieticonic2025@gmail.com" 
                      className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-dark)] transition-colors break-all"
                    >
                      Vieticonic2025@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScheduleList({ hours }: { hours: any[] }) {
  const today = new Date().getDay();
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  
  // Group by identical hours to save space (optional, but clean)
  // Actually user wants "Update this based on the day, automatically"
  // Let's show a concise list: 
  
  // Strategy: Group consecutive days with same hours
  const grouped = hours.reduce((acc: any[], curr) => {
    const last = acc[acc.length - 1];
    const timeStr = `${curr.open} - ${curr.close}`;
    
    if (last && last.timeStr === timeStr && last.endDayIndex === curr.day - 1) {
       last.endDayIndex = curr.day;
       last.days.push(curr.day);
    } else {
       // Handle wrapping (Sun -> Mon) if needed, but simpler to just list or group sequential
       // Since input is sorted by day 0..6, but week usually starts Mon in display or Sun? 
       // Let's just display distinct groups.
       // Actually, the user input has specific ranges.
       acc.push({
         startDayIndex: curr.day,
         endDayIndex: curr.day,
         days: [curr.day],
         timeStr,
         open: curr.open,
         close: curr.close
       });
    }
    return acc;
  }, []);

  return (
    <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-[var(--text-muted)]">
      {grouped.map((group: any, idx: number) => {
         const isTodayIncluded = group.days.includes(today);
         
         let dayLabel = "";
         if (group.days.length === 1) {
           dayLabel = dayNames[group.days[0]];
         } else if (group.days.length === 7) {
           dayLabel = "Every Day";
         } else {
            // Check if consecutive
            // Our grouping logic above only groups consecutive indices.
            // Note: Sunday is 0. If we want Mon-Sun ordering, we might need to sort.
            // The helper arrays are 0-6 (Sun-Sat).
            // Let's just use the first and last day name if > 1
            dayLabel = `${dayNames[group.startDayIndex]} – ${dayNames[group.endDayIndex]}`;
         }

         return (
          <div key={idx} className={cn("flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-2 p-2 rounded transition-colors", isTodayIncluded ? "bg-[var(--brand-gold)]/10 text-[var(--brand-dark)] font-medium" : "")}>
            <span className="flex-shrink-0">{dayLabel}</span>
            <span className={cn("font-semibold", isTodayIncluded ? "text-[var(--brand-dark)]" : "text-[var(--brand-dark)]")}>
              {formatTime(group.open)} – {formatTime(group.close)}
            </span>
          </div>
         );
      })}
    </div>
  );
}

function formatTime(timeStr: string) {
  const [h, m] = timeStr.split(":").map(Number);
  const ampm = h >= 12 ? "pm" : "am";
  const h12 = h % 12 || 12;
  return `${h12}${m > 0 ? `:${m.toString().padStart(2, "0")}` : ""} ${ampm}`;
}