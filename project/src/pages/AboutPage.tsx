import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Github, Linkedin, Mail, ArrowRight, Globe, Book, Heart } from 'lucide-react';

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  const teamMembers = [
    
    {
      name: 'Vibhanshu Sharma',
      role: 'Full-Stack Developer',
      image: '',
      bio: ' Passionate Front-end devloper , Uses Nodejs to Work On with  ',
      social: {
        github: 'https://github.com/',
        linkedin: 'https://www.linkedin.com/in',
        email: '',
      },
    },
    // {
    //   name: 'Michael Rivera',
    //   role: 'ASL Specialist',
    //   image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    //   bio: 'Deaf educator with 10+ years of experience teaching ASL and advocating for accessibility.',
    //   social: {
    //     github: '#',
    //     linkedin: '#',
    //     email: 'michael@signai.example.com',
    //   },
    // },
    {
      name: 'Rohit Joshi',
      role: 'Product Designer,ASL Specialist',
      image: '',
      bio: 'UX/UI designer focused on creating accessible and intuitive experiences for all users.',
      social: {
        github: '#',
        linkedin: 'https://www.linkedin.com/in',
        email: '',
      },
    },
  ];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About SDS
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We're on a mission to break communication barriers using Machine Learning sign language technology
          </p>
        </section>

        {/* Our Story section
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  Founded in 2023, SignAI began with a simple idea: use technology to bridge the communication gap between deaf and hearing communities.
                </p>
                <p>
                  Our team of AI engineers, ASL specialists, and accessibility advocates came together to create a tool that makes sign language recognition accessible to everyone.
                </p>
                <p>
                  What started as a research project has evolved into a mission to use AI for social good, making communication more inclusive and accessible worldwide.
                </p>
              </div>
              <div className="mt-8">
                <Button
                  onClick={() => navigate('/recognition')}
                  size="lg"
                >
                  Try Our Tool
                </Button>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.pexels.com/photos/3194519/pexels-photo-3194519.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Team collaboration" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section> */}

        {/* Our Mission section */}
        <section className="mb-16">
          <Card className="px-8 py-12 bg-gradient-to-r from-primary-600 to-accent-700 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl mb-8">
                "To harness the power of Machine Learning to break down communication barriers and create a more inclusive world for the deaf and hard of hearing community."
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center mb-4">
                    <Globe size={32} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">Accessibility</h3>
                  <p className="text-center text-white text-opacity-90">
                    Making sign language recognition technology available to everyone, everywhere.
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center mb-4">
                    <Book size={32} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">Education</h3>
                  <p className="text-center text-white text-opacity-90">
                    Promoting sign language learning and raising awareness about deaf culture.
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center mb-4">
                    <Heart size={32} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">Inclusion</h3>
                  <p className="text-center text-white text-opacity-90">
                    Building bridges between deaf and hearing communities through technology.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Team section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{member.bio}</p>
                  <div className="flex space-x-3">
                    <a 
                      href={member.social.github} 
                      className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                      aria-label={`${member.name}'s GitHub`}
                    >
                      <Github size={18} />
                    </a>
                    <a 
                      href={member.social.linkedin} 
                      className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                      aria-label={`${member.name}'s LinkedIn`}
                    >
                      <Linkedin size={18} />
                    </a>
                    <a 
                      href={`mailto:${member.social.email}`} 
                      className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Join Us in Our Mission
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Try our sign language recognition tool and help us improve accessibility for everyone.
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate('/recognition')}
            icon={<ArrowRight className="ml-2" size={20} />}
          >
            Get Started Now
          </Button>
        </section>
      </div>
    </MainLayout>
  );
};

export default AboutPage;