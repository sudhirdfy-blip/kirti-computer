import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Palette, 
  Calculator, 
  Monitor, 
  Search, 
  Clock, 
  CheckCircle,
  ArrowRight,
  BookOpen,
  Keyboard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

const categories = [
  { id: 'all', name: 'All Courses' },
  { id: 'basic', name: 'Basic' },
  { id: 'advanced', name: 'Advanced' },
  { id: 'professional', name: 'Professional' },
];

const courses = [
  {
    id: 1,
    title: 'MS Office & Internet',
    category: 'basic',
    description: 'Comprehensive training in Word, Excel, PowerPoint, and Outlook.',
    icon: Monitor,
    duration: '2 Months',
    syllabus: ['MS Word', 'MS Excel', 'MS PowerPoint', 'Internet Basics'],
    level: 'Beginner'
  },
  {
    id: 2,
    title: 'English/Hindi Typing',
    category: 'basic',
    description: 'Master speed and accuracy in typing for government and private jobs.',
    icon: Keyboard,
    duration: '1 Month',
    syllabus: ['Touch Typing', 'Speed Building', 'Accuracy Drills'],
    level: 'Beginner'
  },
  {
    id: 3,
    title: 'Tally Prime with GST',
    category: 'advanced',
    description: 'Advanced accounting with Tally Prime, including GST and taxation.',
    icon: Calculator,
    duration: '3 Months',
    syllabus: ['Accounting Basics', 'GST Filing', 'Inventory Management', 'Payroll'],
    level: 'Intermediate'
  },
  {
    id: 4,
    title: 'Graphic Designing',
    category: 'advanced',
    description: 'Professional design course covering industry-standard tools.',
    icon: Palette,
    duration: '4 Months',
    syllabus: ['Photoshop', 'Illustrator', 'CorelDraw', 'InDesign'],
    level: 'Intermediate'
  },
  {
    id: 5,
    title: 'Full Stack Web Dev',
    category: 'professional',
    description: 'Build modern, responsive websites using the latest technologies.',
    icon: Code,
    duration: '6 Months',
    syllabus: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
    level: 'Advanced'
  },
  {
    id: 6,
    title: 'Digital Marketing',
    category: 'professional',
    description: 'Learn to promote businesses online and master social media.',
    icon: Search,
    duration: '3 Months',
    syllabus: ['SEO', 'Social Media Marketing', 'Google Ads', 'Content Strategy'],
    level: 'Advanced'
  }
];

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeTab === 'all' || course.category === activeTab;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="container mx-auto px-4 space-y-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Our Courses</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Explore our wide range of industry-oriented computer courses designed to help you succeed in the digital age.
          </p>
          
          <div className="max-w-xl mx-auto relative mt-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
            <Input 
              placeholder="Search for a course..." 
              className="pl-10 h-12 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Course List */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
            <div className="flex justify-center mb-12">
              <TabsList className="bg-white border shadow-sm">
                {categories.map(cat => (
                  <TabsTrigger key={cat.id} value={cat.id} className="px-6">
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full flex flex-col border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-4">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <course.icon className="h-6 w-6 text-primary" />
                        </div>
                        <Badge variant="secondary">{course.level}</Badge>
                      </div>
                      <CardTitle className="text-xl">{course.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                      <div className="flex items-center text-sm text-slate-500">
                        <Clock className="h-4 w-4 mr-2" />
                        Duration: {course.duration}
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Syllabus Highlights</p>
                        <ul className="grid grid-cols-2 gap-2">
                          {course.syllabus.map((item, i) => (
                            <li key={i} className="flex items-center text-xs text-slate-600">
                              <CheckCircle className="h-3 w-3 mr-1.5 text-green-500 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-6 border-t">
                      <Button className="w-full group" asChild>
                        <a href={`https://wa.me/919819590553?text=Hi, I am interested in the ${course.title} course.`} target="_blank" rel="noreferrer">
                          Enroll Now <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-20 space-y-4">
                <BookOpen className="h-12 w-12 mx-auto text-slate-300" />
                <h3 className="text-xl font-bold text-slate-900">No courses found</h3>
                <p className="text-slate-500">Try adjusting your search or category filter.</p>
                <Button variant="outline" onClick={() => { setSearchQuery(''); setActiveTab('all'); }}>
                  Reset Filters
                </Button>
              </div>
            )}
          </Tabs>
        </div>
      </section>

      {/* Certification Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-white overflow-hidden relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="space-y-6">
                <Badge className="bg-primary hover:bg-primary">Certification & Placement</Badge>
                <h2 className="text-3xl md:text-4xl font-bold">Get Certified by Industry Leaders</h2>
                <p className="text-slate-400 leading-relaxed">
                  Upon successful completion of your course, you will receive a certificate recognized by leading companies and government organizations. We also provide dedicated placement assistance to help you land your first job.
                </p>
                <ul className="space-y-3">
                  {[
                    'Government Recognized Certificates',
                    'ISO 9001:2015 Certified Institute',
                    'Resume Building Workshops',
                    'Mock Interview Sessions',
                    '100% Placement Assistance'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] bg-slate-800 rounded-xl flex items-center justify-center p-6 text-center">
                  <p className="text-sm font-bold">Government Approved</p>
                </div>
                <div className="aspect-[4/3] bg-slate-800 rounded-xl flex items-center justify-center p-6 text-center">
                  <p className="text-sm font-bold">Industry Recognized</p>
                </div>
                <div className="aspect-[4/3] bg-slate-800 rounded-xl flex items-center justify-center p-6 text-center">
                  <p className="text-sm font-bold">Job Oriented</p>
                </div>
                <div className="aspect-[4/3] bg-slate-800 rounded-xl flex items-center justify-center p-6 text-center">
                  <p className="text-sm font-bold">Skill Focused</p>
                </div>
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          </div>
        </div>
      </section>
    </div>
  );
}
