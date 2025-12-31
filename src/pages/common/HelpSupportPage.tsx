import { useState } from 'react';
import { HelpCircle, Search, MessageCircle, Book, Mail, Phone, FileText, User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default function HelpSupportPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const faqCategories = [
    { name: 'Getting Started', icon: <Book className="w-5 h-5" />, count: 12 },
    { name: 'Account Management', icon: <User className="w-5 h-5" />, count: 8 },
    { name: 'Features Guide', icon: <FileText className="w-5 h-5" />, count: 15 },
    { name: 'Troubleshooting', icon: <HelpCircle className="w-5 h-5" />, count: 10 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Help & Support</h2>
          <p className="text-sm text-muted-foreground mt-1">Get help and support for WU-CMS</p>
        </div>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search for help articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </Card>

      {/* Contact Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 hover-lift cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Mail className="w-6 h-6 text-indigo-500" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Email Support</h3>
              <p className="text-sm text-muted-foreground">support@wucms.edu.et</p>
            </div>
          </div>
        </Card>
        <Card className="p-6 hover-lift cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Phone className="w-6 h-6 text-indigo-500" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Phone Support</h3>
              <p className="text-sm text-muted-foreground">+251 XXX XXX XXX</p>
            </div>
          </div>
        </Card>
        <Card className="p-6 hover-lift cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-indigo-500" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Live Chat</h3>
              <p className="text-sm text-muted-foreground">Available 24/7</p>
            </div>
          </div>
        </Card>
      </div>

      {/* FAQ Categories */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Browse by Category</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {faqCategories.map((category, index) => (
            <Card key={index} className="p-6 hover-lift cursor-pointer animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-16 h-16 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                  {category.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{category.name}</h4>
                  <p className="text-xs text-muted-foreground">{category.count} articles</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button variant="outline" className="justify-start text-foreground">
            <FileText className="w-4 h-4 mr-2" />
            User Manual
          </Button>
          <Button variant="outline" className="justify-start text-foreground">
            <Book className="w-4 h-4 mr-2" />
            Video Tutorials
          </Button>
          <Button variant="outline" className="justify-start text-foreground">
            <HelpCircle className="w-4 h-4 mr-2" />
            FAQ
          </Button>
          <Button variant="outline" className="justify-start text-foreground">
            <MessageCircle className="w-4 h-4 mr-2" />
            Contact Support
          </Button>
        </div>
      </Card>
    </div>
  );
}

