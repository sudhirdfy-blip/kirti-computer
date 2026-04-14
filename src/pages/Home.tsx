import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Users, 
  Award, 
  Laptop, 
  ArrowRight, 
  Star,
  Code,
  Palette,
  Calculator,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const popularCourses = [
  {
    title: 'Web Development',
    description: 'Master HTML, CSS, JavaScript, and React to build modern websites.',
    icon: Code,
    duration: '6 Months',
    tag: 'Professional'
  },
  {
    title: 'Graphic Design',
    description: 'Learn Photoshop, Illustrator, and CorelDraw for creative careers.',
    icon: Palette,
    duration: '4 Months',
    tag: 'Creative'
  },
  {
    title: 'Tally Prime',
    description: 'Expert training in accounting, GST, and financial management.',
    icon: Calculator,
    duration: '3 Months',
    tag: 'Accounting'
  }
];

const stats = [
  { label: 'Students Trained', value: '10,000+' },
  { label: 'Years of Excellence', value: '25+' },
  { label: 'Courses Offered', value: '50+' },
  { label: 'Placement Rate', value: '95%' }
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <Badge variant="secondary" className="px-4 py-1 text-sm font-medium">
                #1 Computer Institute in Wadala
              </Badge>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Upgrade Your Skills with <span className="text-primary">Keerti Computer Institute</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                Join Mumbai's premier computer training center. From basic literacy to advanced programming, we provide industry-relevant skills for your dream career.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="h-12 px-8 text-base">
                  <Link to="/contact">Enroll Now</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base">
                  <Link to="/courses">View Courses</Link>
                </Button>
              </div>
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img 
                        src={`https://picsum.photos/seed/student${i}/100/100`} 
                        alt="Student" 
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center text-yellow-500">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    <span className="ml-2 font-bold text-slate-900">4.6/5</span>
                  </div>
                  <p className="text-slate-500">Trusted by 10k+ students</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/institute/800/600" 
                  alt="Computer Lab" 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-bold text-xl">Modern Computer Labs</p>
                    <p className="text-sm text-slate-200">Equipped with latest hardware & software</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 h-32 w-32 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 bg-blue-600/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Popular Courses</h2>
              <p className="text-slate-600 max-w-2xl">
                Choose from our wide range of professional courses designed to make you industry-ready.
              </p>
            </div>
            <Button asChild variant="ghost" className="group">
              <Link to="/courses" className="flex items-center">
                View All Courses <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {popularCourses.map((course, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full border-slate-200 hover:border-primary/50 transition-colors shadow-sm hover:shadow-md">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <course.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl">{course.title}</CardTitle>
                      <Badge variant="outline" className="text-[10px] uppercase">{course.tag}</Badge>
                    </div>
                    <CardDescription className="text-slate-600 mt-2">
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-between items-center pt-4 border-t">
                    <span className="text-sm font-medium text-slate-500">Duration: {course.duration}</span>
                    <Button variant="link" className="p-0 h-auto text-primary" asChild>
                      <Link to="/courses">Learn More</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">Why Choose Keerti?</h2>
              <p className="text-slate-400 text-lg">
                We don't just teach software; we build careers. Our methodology focuses on practical learning and real-world applications.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: 'Expert Faculty', desc: 'Learn from industry veterans with years of experience.', icon: Users },
                  { title: 'Practical Focus', desc: '80% hands-on practical training in every course.', icon: Laptop },
                  { title: 'Certification', desc: 'Recognized certificates to boost your resume.', icon: Award },
                  { title: 'Job Support', desc: 'Placement assistance and interview preparation.', icon: CheckCircle2 },
                ].map((item, i) => (
                  <div key={i} className="flex space-x-4">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-sm text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-full border border-slate-800 absolute inset-0 animate-pulse" />
              <div className="aspect-square rounded-full border border-slate-800 scale-75 absolute inset-0" />
              <div className="relative z-10 bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                      <Star className="h-6 w-6 text-yellow-500 fill-current" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">4.6 Google Rating</p>
                      <p className="text-slate-400">Based on 500+ student reviews</p>
                    </div>
                  </div>
                  <blockquote className="text-lg italic text-slate-300">
                    "The best place to learn Tally and Graphic Design. The teachers are very supportive and the lab facilities are excellent."
                  </blockquote>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-slate-600" />
                    <div>
                      <p className="font-bold">Rahul Sharma</p>
                      <p className="text-xs text-slate-500">Web Development Student</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white">Ready to Start Your Journey?</h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Book a free demo class today and experience our teaching methodology firsthand.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary" className="h-12 px-8 text-base font-bold">
              <Link to="/contact">Book Free Demo</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base bg-transparent text-white border-white hover:bg-white hover:text-primary">
              <a href="https://wa.me/919819590553" target="_blank" rel="noreferrer" className="flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" /> Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
