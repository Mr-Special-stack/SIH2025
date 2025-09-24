import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { MapPin, Camera, Bell, BarChart3, Users, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onGetStarted: () => void;
  onViewAsAdmin: () => void;
}

export function LandingPage({ onGetStarted, onViewAsAdmin }: LandingPageProps) {
  const features = [
    {
      icon: Camera,
      title: 'Photo Reports',
      description: 'Capture issues with photos and automatic location tagging'
    },
    {
      icon: MapPin,
      title: 'Real-time Mapping',
      description: 'View all reported issues on an interactive city map'
    },
    {
      icon: Bell,
      title: 'Live Updates',
      description: 'Get notified about the progress of your reports'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track response times and resolution statistics'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Crowdsourced reporting from engaged citizens'
    },
    {
      icon: Clock,
      title: 'Quick Response',
      description: 'Automated routing to relevant municipal departments'
    }
  ];

  const stats = [
    { number: '1,247', label: 'Issues Reported' },
    { number: '892', label: 'Issues Resolved' },
    { number: '72%', label: 'Resolution Rate' },
    { number: '2.3 days', label: 'Avg. Response Time' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/20" />
        <div className="relative px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Make Your City Better
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Report civic issues instantly. Track progress in real-time. 
              Help your local government respond faster to community needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6" onClick={onGetStarted}>
                Report an Issue
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6" onClick={onViewAsAdmin}>
                Municipal Admin Login
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="px-4 -mt-8 md:-mt-16">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1746047226421-f7ecb2591bed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXZpYyUyMGNpdHklMjBpbmZyYXN0cnVjdHVyZXxlbnwxfHx8fDE3NTgzNjY3ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="City infrastructure"
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-4 py-16 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A simple, efficient platform connecting citizens with their local government
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of citizens working together to improve their communities
          </p>
          <Button size="lg" className="text-lg px-8 py-6" onClick={onGetStarted}>
            Start Reporting Issues
          </Button>
        </div>
      </div>
    </div>
  );
}