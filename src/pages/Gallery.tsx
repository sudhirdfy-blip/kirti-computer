import { motion } from 'motion/react';
import { Image as ImageIcon, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';

const galleryItems = [
  { id: 1, title: 'Modern Computer Lab', category: 'Infrastructure', image: 'https://picsum.photos/seed/lab1/800/600' },
  { id: 2, title: 'Student Workshop', category: 'Activities', image: 'https://picsum.photos/seed/student1/800/600' },
  { id: 3, title: 'Certification Ceremony', category: 'Events', image: 'https://picsum.photos/seed/event1/800/600' },
  { id: 4, title: 'Graphic Design Class', category: 'Infrastructure', image: 'https://picsum.photos/seed/lab2/800/600' },
  { id: 5, title: 'Web Dev Bootcamp', category: 'Activities', image: 'https://picsum.photos/seed/student2/800/600' },
  { id: 6, title: 'Annual Day Celebration', category: 'Events', image: 'https://picsum.photos/seed/event2/800/600' },
  { id: 7, title: 'Tally Practical Session', category: 'Activities', image: 'https://picsum.photos/seed/student3/800/600' },
  { id: 8, title: 'Institute Entrance', category: 'Infrastructure', image: 'https://picsum.photos/seed/lab3/800/600' },
  { id: 9, title: 'Alumni Meetup', category: 'Events', image: 'https://picsum.photos/seed/event3/800/600' },
];

export default function Gallery() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Our Gallery</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Take a look at our state-of-the-art facilities, student activities, and memorable events.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary text-xs font-bold uppercase tracking-widest mb-1">{item.category}</span>
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  <div className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                    <ZoomIn className="h-5 w-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section Placeholder */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Watch Our Demo Classes</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Get a glimpse of our teaching style and classroom environment through these short videos.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="aspect-video rounded-2xl bg-slate-900 flex items-center justify-center relative overflow-hidden group">
                <img 
                  src={`https://picsum.photos/seed/video${i}/800/450`} 
                  alt="Video Thumbnail" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform cursor-pointer">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 text-left">
                  <p className="text-white font-bold text-lg">Demo Class {i}: Web Development</p>
                  <p className="text-slate-300 text-sm">Duration: 15:00</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-primary/5 rounded-3xl p-12 text-center space-y-6 border border-primary/10">
            <ImageIcon className="h-12 w-12 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Want to see more?</h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Follow us on Instagram to stay updated with our latest activities, student projects, and events.
            </p>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white" asChild>
              <a href="#" target="_blank">Follow on Instagram</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
