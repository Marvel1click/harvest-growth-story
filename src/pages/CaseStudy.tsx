import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ArrowRight, Leaf, Truck, RefreshCw, TrendingUp, Users, CheckCircle, ChevronDown, ChevronUp, Menu } from 'lucide-react';

// Import generated images
import heroImage from "@/assets/hero-organic-harvest.jpg";
import produceBaskets from "@/assets/organic-produce-baskets.jpg";
import dashboardMockup from "@/assets/dashboard-mockup.jpg";
import clientPortrait from "@/assets/client-portrait.jpg";

const CaseStudy = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isVisible, setIsVisible] = useState({});
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'challenge', label: 'Challenge' },
    { id: 'solution', label: 'Solution' },
    { id: 'results', label: 'Results' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(section => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-display font-bold text-lg sm:text-xl text-foreground">Agency Portfolio</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    activeSection === section.id 
                      ? 'text-primary border-b-2 border-primary' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              {/* Desktop CTA Button */}
              <Button variant="organic" size="sm" className="hidden sm:flex">
                Work With Us
              </Button>
              
              {/* Mobile Menu */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72">
                  <div className="flex flex-col space-y-6 pt-6">
                    <div className="font-display font-bold text-xl text-foreground">
                      Navigation
                    </div>
                    <div className="flex flex-col space-y-4">
                      {sections.map((section) => (
                        <button
                          key={section.id}
                          onClick={() => {
                            scrollToSection(section.id);
                            setIsMobileMenuOpen(false);
                          }}
                          className={`text-left text-base font-medium transition-colors duration-200 p-3 rounded-lg ${
                            activeSection === section.id 
                              ? 'text-primary bg-primary/10' 
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                          }`}
                        >
                          {section.label}
                        </button>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-border">
                      <Button variant="organic" className="w-full">
                        Work With Us
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/40" />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
          <Badge className="mb-6 bg-primary-soft text-primary border-none animate-fade-in">
            Case Study
          </Badge>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 animate-slide-up">
            Organic Harvest Market:
            <span className="block text-primary">Fresh Tech for Fresh Food</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Building a smarter platform for perishable inventory, delivery, and subscriptions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button variant="hero" size="lg" onClick={() => scrollToSection('overview')}>
              Explore the Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="organic-outline" size="lg">
              View Live Site
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown 
            className="h-8 w-8 text-primary cursor-pointer" 
            onClick={() => scrollToSection('overview')}
          />
        </div>
      </section>

      {/* Project Overview */}
      <section id="overview" className="py-20 bg-gradient-organic">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-foreground mb-6">
                Project Overview
              </h2>
              <div className="w-24 h-1 bg-gradient-hero mx-auto mb-8 rounded-full"></div>
            </div>
            
            <Card className="p-8 md:p-12 shadow-card border-none bg-card/80 backdrop-blur-sm">
              <p className="text-lg leading-relaxed text-foreground mb-8">
                This farm-to-table grocer needed a solution that could handle perishable inventory, 
                complex delivery scheduling, and subscription orders. We created a custom Magento 
                platform with real-time inventory tracking, dynamic delivery slot management, 
                and recurring subscription capabilities.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-soft rounded-organic flex items-center justify-center mx-auto mb-4">
                    <Leaf className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Fresh Inventory</h3>
                  <p className="text-sm text-muted-foreground">Real-time perishable goods tracking</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent rounded-organic flex items-center justify-center mx-auto mb-4">
                    <Truck className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Smart Delivery</h3>
                  <p className="text-sm text-muted-foreground">Dynamic scheduling & routing</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary rounded-organic flex items-center justify-center mx-auto mb-4">
                    <RefreshCw className="h-8 w-8 text-secondary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Subscriptions</h3>
                  <p className="text-sm text-muted-foreground">Recurring orders & memberships</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Challenge / Solution / Outcome */}
      <section id="challenge" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Challenge */}
              <Card className="p-8 shadow-soft hover:shadow-card transition-all duration-300 group">
                <div className="w-12 h-12 bg-destructive/10 rounded-organic flex items-center justify-center mb-6 group-hover:bg-destructive/20 transition-colors">
                  <TrendingUp className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">Challenge</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Managing perishable goods with varying shelf lives, coordinating complex delivery 
                  time slots across multiple zones, and enabling flexible subscription services 
                  while minimizing food waste and maintaining profitability.
                </p>
              </Card>

              {/* Solution */}
              <Card className="p-8 shadow-soft hover:shadow-card transition-all duration-300 group border-2 border-primary/20">
                <div className="w-12 h-12 bg-primary-soft rounded-organic flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">Solution</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Custom Magento platform with real-time inventory tracking system, AI-powered 
                  demand forecasting, dynamic delivery slot management, and flexible recurring 
                  order functionality with automated customer communications.
                </p>
              </Card>

              {/* Outcome */}
              <Card className="p-8 shadow-soft hover:shadow-card transition-all duration-300 group">
                <div className="w-12 h-12 bg-organic-green/10 rounded-organic flex items-center justify-center mb-6 group-hover:bg-organic-green/20 transition-colors">
                  <Users className="h-6 w-6 text-organic-green" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">Outcome</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Achieved 40% reduction in inventory waste, 85% improvement in delivery accuracy, 
                  and established a steady stream of 2,500+ recurring subscription customers 
                  generating predictable monthly revenue.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Storytelling */}
      <section id="solution" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Lifestyle Image */}
            <div className="mb-16">
              <div className="relative overflow-hidden rounded-organic">
                <img 
                  src={produceBaskets} 
                  alt="Fresh organic produce in baskets" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <Badge className="bg-card text-foreground border-none shadow-soft">
                    Sustainable & Fresh
                  </Badge>
                </div>
              </div>
            </div>

            {/* Device Mockup */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-display font-bold text-foreground mb-6">
                  Intelligent Dashboard
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  Our custom dashboard provides real-time insights into inventory levels, 
                  delivery performance, and subscription metrics, enabling data-driven 
                  decisions that reduce waste and improve customer satisfaction.
                </p>
                <ul className="space-y-3">
                  {[
                    'Real-time perishable goods tracking',
                    'Predictive inventory management',
                    'Dynamic delivery route optimization',
                    'Subscription analytics & insights'
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center text-muted-foreground">
                      <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-hero rounded-organic opacity-10"></div>
                <img 
                  src={dashboardMockup} 
                  alt="Dashboard interface mockup" 
                  className="relative rounded-organic shadow-card w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section id="results" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold text-foreground mb-16">
              Measurable Impact
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8">
                <div className="text-5xl font-display font-bold text-primary mb-4">40%</div>
                <div className="text-lg font-semibold text-foreground mb-2">Reduction in Waste</div>
                <div className="text-muted-foreground">Through predictive inventory management</div>
              </div>
              
              <div className="p-8">
                <div className="text-5xl font-display font-bold text-accent-deep mb-4">85%</div>
                <div className="text-lg font-semibold text-foreground mb-2">Delivery Accuracy</div>
                <div className="text-muted-foreground">With smart routing optimization</div>
              </div>
              
              <div className="p-8">
                <div className="text-5xl font-display font-bold text-organic-green mb-4">2.5K+</div>
                <div className="text-lg font-semibold text-foreground mb-2">Subscribers</div>
                <div className="text-muted-foreground">Active recurring customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonial */}
      <section className="py-20 bg-gradient-earth">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 shadow-card border-none bg-card/90 backdrop-blur-sm">
              <div className="text-center mb-8">
                <img 
                  src={clientPortrait} 
                  alt="Sarah Mitchell, Founder of Organic Harvest Market" 
                  className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
                />
                <blockquote className="text-xl font-medium text-foreground italic leading-relaxed mb-6">
                  "The platform transformed how we manage our business. We've seen dramatic 
                  improvements in efficiency and our customers love the subscription service. 
                  It's exactly what we needed to scale sustainably."
                </blockquote>
                <div>
                  <div className="font-semibold text-foreground">Sarah Mitchell</div>
                  <div className="text-muted-foreground">Founder, Organic Harvest Market</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-foreground mb-4">
                More Case Studies
              </h2>
              <p className="text-lg text-muted-foreground">
                Explore our other successful digital transformations
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'FinTech Revolution', category: 'Financial Services', color: 'bg-blue-500' },
                { title: 'Healthcare Innovation', category: 'Medical Technology', color: 'bg-red-500' },
                { title: 'E-learning Platform', category: 'Education Tech', color: 'bg-purple-500' }
              ].map((project, index) => (
                <Card key={index} className="group cursor-pointer hover:shadow-card transition-all duration-300">
                  <div className={`h-32 ${project.color} rounded-t-lg relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                  </div>
                  <div className="p-6">
                    <Badge className="mb-3 bg-muted text-muted-foreground border-none">
                      {project.category}
                    </Badge>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Learn how we helped transform their digital presence
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-hero text-center">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-primary-foreground">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Let's Build Your Next Digital Transformation
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Ready to create something amazing together? We'd love to hear about your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-card text-foreground hover:bg-card/90">
                Work With Us
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudy;