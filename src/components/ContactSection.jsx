import { Mail, Phone, MapPin, Linkedin, X, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"


const contactEmail = "ycremy2000@gmail.com";
const formId = import.meta.env.VITE_CONTACT_FORM_ID?.trim() || "xgayzpwq";
const canSendDirectly = /^[a-zA-Z0-9]+$/.test(formId);

export const ContactSection = () => {
  const [notice, setNotice] = useState("");
  const [isSending, setIsSending] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const [name, email, message] = ["name", "email", "message"].map(
      (key) => String(fields.get(key) || "").trim(),
    );
    if (!name || !email || !message) {
      setNotice("Please enter your name, email address and message.");
      return;
    }
    if (canSendDirectly) {
      setIsSending(true);
      setNotice("Sending your message…");
      try {
        const response = await fetch("https://formspree.io/f/" + formId, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message, _subject: "Portfolio inquiry" }),
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok || (await response.json()).ok !== true) throw new Error("Delivery not confirmed");
        form.reset();
        setNotice("Thanks! Your message was submitted.");
      } catch {
        setNotice("I couldn’t confirm your message went through. Try again or use the email address shown.");
      } finally {
        setIsSending(false);
      }
      return;
    }

    const subject = encodeURIComponent("Portfolio inquiry");
    const body = encodeURIComponent(
      [message, "", "From: " + name, "Reply email: " + email].join("\r\n"),
    );
    if (event.nativeEvent.submitter?.value === "gmail") {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(contactEmail)
          + "&su=" + subject + "&body=" + body,
        "_blank", "noopener,noreferrer",
      );
      setNotice("Send the draft in Gmail. If it didn’t open, you can email the address shown.");
    } else {
      window.location.href = "mailto:" + contactEmail + "?subject=" + subject + "&body=" + body;
      setNotice("Send the draft in your email app. If no app opened, try Open in Gmail.");
    }
  };
    return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
       <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
        Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        If you have any questions or would like to discuss a project, feel free to reach out.
        I'm always open to new opportunities and collaborations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
           <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
           <div className="space-y-6 justify-center">
            <div className="flex items-start space-x-4">
               <div className="p-3 rounded-full bg-primary/10">
                 <Mail className="h-6 w-6 text-primary"/>
               </div>
               <div>
                 <h4 className="font-medium">Email</h4>
                 <a href={"mailto:" + contactEmail} className="text-muted-foreground hover:text-primary transition-colors">
                   {contactEmail}
                 </a>
               </div>
            </div>
            <div className="flex items-start space-x-4">
               <div className="p-3 rounded-full bg-primary/10">
                 <Phone className="h-6 w-6 text-primary"/>
               </div>
               <div>
                 <h4 className="font-medium">Phone</h4>
                 <a href="tel:+254723494623" className="text-muted-foreground hover:text-primary transition-colors">
                     +254 723494623
                 </a>
               </div>
            </div>
            <div className="flex items-start space-x-4">
               <div className="p-3 rounded-full bg-primary/10">
                 <MapPin className="h-6 w-6 text-primary"/>
               </div>
               <div>
                 <h4 className="font-medium">Location</h4>
                 <a  className="text-muted-foreground hover:text-primary transition-colors">
                     Nairobi, Kenya
                 </a>
               </div>
            </div>
           </div>
           <div className="pt-8"> 
               <h4 className="font-medium mb-4">Connect With Me</h4>
               <div className="flex space-x-4 justify-center">
                <a href="https://www.linkedin.com/in/remy-richard-91b9a8326/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin aria-hidden="true" />
                </a>
                <a href="https://x.com/yc_remy2000" target="_blank" rel="noopener noreferrer" aria-label="X">
                  <X aria-hidden="true" />
                </a>
              

               </div>
           </div>
          </div>
          
          <div className="bg-card p-8 rounded-lg shadow-xs">
              <h3 className="text-2xl font-semibold mb-6">{canSendDirectly ? "Send a Message" : "Write an Email"}</h3>
              <p className="mb-6 text-sm text-muted-foreground">{canSendDirectly ? "Send your message directly from this page. Formspree processes your submission." : "Open a draft in your email app or Gmail, then send it from there."}</p>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" 
                  className="block text-sm font-medium mb-2"
                  >
                    Your Name</label>
                  <input type="text" id="name" name="name" maxLength={100} required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="John Doe..." 
                  />
                </div>

                  <div>
                  <label htmlFor="email" 
                  className="block text-sm font-medium mb-2"
                  >
                    Your Email</label>
                  <input type="email" id="email" name="email" maxLength={254} required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="john@example.com" 
                  />
                </div>

                  <div>
                  <label htmlFor="message" 
                  className="block text-sm font-medium mb-2"
                  >
                    Your Message</label>
                  <textarea id="message" name="message" maxLength={2000} required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none "
                  placeholder="Hello, I'd like to talk about..." 
                  />
                </div>

                <button 
                type="submit"
                value="email" disabled={isSending}
                 className={cn(
                  "cosmic-button w-full flex items-center justify-center gap-2"
                )}>
                 {isSending ? "Sending…" : canSendDirectly ? "Send Message" : "Open Email Draft"}
                  <Send size={16} aria-hidden="true" />
                </button>
                {!canSendDirectly && <button type="submit" value="gmail" className="w-full rounded-md border border-input px-4 py-2 hover:text-primary">
                  Open in Gmail
                </button> }
                <p role="status" className="text-sm text-muted-foreground">{notice}</p>
              </form>
          </div>
        </div>
      </div>
    </section>)
}
