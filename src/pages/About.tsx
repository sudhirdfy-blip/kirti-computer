import { motion } from 'motion/react';
import { Target, Eye, Award, Users, History, GraduationCap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-4 text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold"
          >
            About Keerti Computer Institute
          </motion.h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A legacy of excellence in computer education since 1998, shaping the careers of thousands of students in Mumbai.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-primary">
                <History className="h-5 w-5" />
                <span className="font-bold uppercase tracking-wider text-sm">Our Story</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900">25+ Years of Empowering Students</h2>
              <p className="text-slate-600 leading-relaxed">
                Keerti Computer Institute was founded with a simple yet powerful vision: to bridge the digital divide and provide high-quality, affordable computer education to everyone. 
              </p>
              <p className="text-slate-600 leading-relaxed">
                Over the past two decades, we have evolved from a small training center into one of Mumbai's most trusted names in technical education. Our commitment to practical learning and industry alignment has helped over 10,000 students secure their futures in various sectors.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">1998</p>
                  <p className="text-sm text-slate-500">Year Established</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">10k+</p>
                  <p className="text-sm text-slate-500">Successful Alumni</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/history/800/600" 
                alt="Institute History" 
                referrerPolicy="no-referrer"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-xl shadow-lg hidden md:block">
                <Award className="h-10 w-10 mb-2" />
                <p className="font-bold">ISO Certified</p>
                <p className="text-xs opacity-80">Quality Education Standards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed">
                  To provide accessible, industry-relevant computer education that empowers individuals with the skills needed to thrive in a technology-driven world. We strive to maintain the highest standards of teaching and practical training.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-blue-600/10 flex items-center justify-center">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold">Our Vision</h3>
                <p className="text-slate-600 leading-relaxed">
                  To be a leading center of excellence in technical vocational training, recognized for producing skilled professionals who contribute meaningfully to the digital economy and society at large.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Meet Our Expert Faculty</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our instructors are not just teachers; they are industry professionals with years of practical experience.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Mr. Amit Verma', role: 'Senior Tally Expert', exp: '15+ Years' },
              { name: 'Ms. Priya Shah', role: 'Web Development Head', exp: '10+ Years' },
              { name: 'Mr. Rajesh Gupta', role: 'Graphic Design Lead', exp: '12+ Years' },
              { name: 'Ms. Sneha Patil', role: 'Digital Marketing Coach', exp: '8+ Years' },
            ].map((member, i) => (
              <div key={i} className="space-y-4">
                <div className="aspect-square rounded-2xl bg-slate-100 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/faculty${i}/400/400`} 
                    alt={member.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">{member.name}</h4>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                  <p className="text-xs text-slate-500 mt-1">Experience: {member.exp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <GraduationCap className="h-8 w-8 mx-auto opacity-80" />
              <p className="text-4xl font-bold">95%</p>
              <p className="text-sm opacity-80 uppercase tracking-widest">Placement Rate</p>
            </div>
            <div className="space-y-2">
              <Users className="h-8 w-8 mx-auto opacity-80" />
              <p className="text-4xl font-bold">500+</p>
              <p className="text-sm opacity-80 uppercase tracking-widest">Batches Completed</p>
            </div>
            <div className="space-y-2">
              <Award className="h-8 w-8 mx-auto opacity-80" />
              <p className="text-4xl font-bold">20+</p>
              <p className="text-sm opacity-80 uppercase tracking-widest">Industry Awards</p>
            </div>
            <div className="space-y-2">
              <History className="h-8 w-8 mx-auto opacity-80" />
              <p className="text-4xl font-bold">25+</p>
              <p className="text-sm opacity-80 uppercase tracking-widest">Years Legacy</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
