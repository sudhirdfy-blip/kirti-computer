import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  Facebook,
  Instagram,
  Twitter,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Have questions? We're here to help. Reach out to us for course inquiries, demo classes, or any other information.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">Get in Touch</h2>
                <p className="text-slate-600">
                  Visit our center or contact us through any of these channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">Our Location</h4>
                    <p className="text-sm text-slate-600">Wadala East, Mumbai, Maharashtra 400037</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">Phone Number</h4>
                    <p className="text-sm text-slate-600">098195 90553</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">Email Address</h4>
                    <p className="text-sm text-slate-600">info@keerticomputer.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">Working Hours</h4>
                    <p className="text-sm text-slate-600">Mon - Sat: 9:00 AM - 8:00 PM</p>
                    <p className="text-sm text-slate-600">Sun: Closed</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 space-y-4">
                <h4 className="font-bold">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-xl bg-slate-50">
                <CardContent className="p-8 md:p-12">
                  {isSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 space-y-6"
                    >
                      <div className="h-20 w-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-slate-900">Message Sent!</h3>
                        <p className="text-slate-600">Thank you for reaching out. Our team will contact you shortly.</p>
                      </div>
                      <Button variant="outline" onClick={() => setIsSubmitted(false)}>Send Another Message</Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input id="name" placeholder="John Doe" required className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" type="tel" placeholder="098195 90553" required className="bg-white" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="john@example.com" required className="bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="course">Interested Course</Label>
                        <select 
                          id="course" 
                          className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Select a course</option>
                          <option value="web-dev">Web Development</option>
                          <option value="graphic-design">Graphic Design</option>
                          <option value="tally">Tally Prime</option>
                          <option value="ms-office">MS Office</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Your Message</Label>
                        <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px] bg-white" required />
                      </div>
                      <Button type="submit" className="w-full h-12 text-base font-bold group">
                        Send Inquiry <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold">Find Us on Map</h2>
              <p className="text-slate-600">Located in the heart of Wadala, easily accessible by train and bus.</p>
            </div>
            <div className="aspect-[21/9] rounded-3xl bg-slate-200 overflow-hidden relative border shadow-inner">
              <img 
                src="https://picsum.photos/seed/map/1600/600" 
                alt="Map Placeholder" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-2xl shadow-2xl border flex items-center space-x-4 max-w-sm">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">Keerti Computer Institute</p>
                    <p className="text-xs text-slate-500">Wadala East, Mumbai, Maharashtra 400037</p>
                    <Button variant="link" className="p-0 h-auto text-primary text-xs mt-1" asChild>
                      <a href="https://maps.google.com" target="_blank" rel="noreferrer">Get Directions</a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919819590553" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 h-16 w-16 bg-green-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 group"
      >
        <MessageSquare className="h-8 w-8" />
        <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-lg shadow-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border">
          Chat with us!
        </span>
      </a>
    </div>
  );
}
