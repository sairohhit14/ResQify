import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface FloodKnowledge {
  keywords: string[];
  response: string;
  quickActions?: string[];
}

const floodKnowledge: FloodKnowledge[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'start'],
    response: "Hello! I'm your Flood Safety Assistant. I can help you with:\n\n• Flood safety tips\n• Evacuation procedures\n• Emergency supplies\n• Water safety\n• Recovery guidance\n\nWhat would you like to know?",
    quickActions: ['Safety Tips', 'Evacuation', 'Emergency Kit', 'After Flood'],
  },
  {
    keywords: ['safety', 'safe', 'tips', 'protect'],
    response: "🛡️ **Flood Safety Tips:**\n\n1. **Stay Informed**: Monitor weather alerts and warnings\n2. **Move to Higher Ground**: If flooding is imminent\n3. **Avoid Floodwater**: Just 6 inches can knock you down\n4. **Never Drive Through Flooded Roads**: Turn around, don't drown\n5. **Disconnect Utilities**: If instructed by authorities\n6. **Stay Away from Power Lines**: Especially in water\n7. **Keep Emergency Kit Ready**: Food, water, first aid\n\nNeed more specific information?",
    quickActions: ['Evacuation', 'Emergency Kit', 'Water Safety'],
  },
  {
    keywords: ['evacuate', 'evacuation', 'leave', 'escape'],
    response: "🚨 **Evacuation Procedures:**\n\n**Before Evacuating:**\n• Listen to emergency broadcasts\n• Gather emergency supplies\n• Secure your home\n• Turn off utilities if instructed\n• Take important documents\n\n**During Evacuation:**\n• Follow designated evacuation routes\n• Avoid flooded areas and roads\n• Stay with family/group\n• Inform someone of your destination\n• Take pets if possible\n\n**Evacuation Kit:**\n• Water (1 gallon per person per day)\n• Non-perishable food\n• Medications\n• Important documents\n• Cash\n• Phone charger\n\n⚠️ If ordered to evacuate, DO NOT DELAY!",
    quickActions: ['Emergency Kit', 'Safety Tips', 'After Flood'],
  },
  {
    keywords: ['emergency kit', 'supplies', 'prepare', 'pack', 'kit'],
    response: "🎒 **Emergency Supply Kit:**\n\n**Essential Items:**\n• Water: 1 gallon per person per day (3-day supply)\n• Food: Non-perishable, 3-day supply\n• Battery-powered radio\n• Flashlight and extra batteries\n• First aid kit\n• Medications (7-day supply)\n• Multi-purpose tool\n• Sanitation items\n• Copies of important documents\n• Cell phone with chargers\n• Cash\n• Emergency blanket\n• Local maps\n\n**Additional Items:**\n• Infant formula and diapers\n• Pet food and supplies\n• Prescription glasses\n• Sleeping bag\n• Change of clothing\n• Fire extinguisher\n\nStore in waterproof containers!",
    quickActions: ['Safety Tips', 'Evacuation', 'Water Safety'],
  },
  {
    keywords: ['water', 'swim', 'walk', 'drive', 'flood water'],
    response: "💧 **Floodwater Safety:**\n\n**NEVER:**\n• Walk through moving water (6 inches can knock you down)\n• Drive through flooded roads (2 feet can float most vehicles)\n• Touch electrical equipment if wet\n• Drink floodwater (contaminated)\n\n**Remember:**\n• \"Turn Around, Don't Drown\"\n• Floodwater contains sewage, chemicals, debris\n• Hidden hazards: manholes, sharp objects, animals\n• Water may be deeper than it appears\n• Current is stronger than it looks\n\n**If Trapped in Vehicle:**\n1. Abandon vehicle immediately\n2. Move to higher ground\n3. Call 911 if safe to do so\n\n**If Swept Away:**\n• Don't fight the current\n• Swim diagonally to shore\n• Grab floating objects for support",
    quickActions: ['Safety Tips', 'Emergency Help', 'After Flood'],
  },
  {
    keywords: ['after', 'recovery', 'cleanup', 'return', 'home'],
    response: "🏠 **After the Flood:**\n\n**Returning Home:**\n• Wait for official clearance\n• Check for structural damage\n• Document damage (photos)\n• Avoid floodwater\n• Wear protective gear\n\n**Safety Checks:**\n• Gas leaks (smell, sound)\n• Electrical damage\n• Contaminated water\n• Mold growth\n• Structural integrity\n\n**Cleanup:**\n• Remove standing water\n• Dry out building (24-48 hours)\n• Discard contaminated items\n• Clean and disinfect\n• Watch for mold\n\n**Health Precautions:**\n• Boil water until safe\n• Wash hands frequently\n• Avoid contact with floodwater\n• Seek medical help if injured\n\n**Insurance:**\n• Contact insurance company\n• Document all damage\n• Keep receipts\n• Don't discard items until documented",
    quickActions: ['Safety Tips', 'Emergency Help', 'Health Info'],
  },
  {
    keywords: ['help', 'emergency', '911', 'rescue', 'danger'],
    response: "🚨 **EMERGENCY HELP:**\n\n**Immediate Danger:**\n• Call 911 immediately\n• Move to highest point\n• Signal for help (flashlight, whistle, bright cloth)\n• Stay calm and visible\n\n**Emergency Contacts:**\n• Emergency Services: 911\n• Local Emergency Management\n• Red Cross: 1-800-RED-CROSS\n• FEMA: 1-800-621-3362\n\n**Use Platform Features:**\n• Report disaster on our map\n• Request resources\n• View nearby shelters\n• Connect with volunteers\n\n**If No Phone Service:**\n• Text messages may work\n• Use emergency radio\n• Signal rescuers visually\n• Stay in safe location\n\n⚠️ DO NOT attempt water rescue yourself!",
    quickActions: ['Report Disaster', 'View Map', 'Safety Tips'],
  },
  {
    keywords: ['health', 'sick', 'disease', 'medical', 'injury'],
    response: "🏥 **Health & Medical:**\n\n**Flood-Related Health Risks:**\n• Contaminated water diseases\n• Mold exposure\n• Carbon monoxide poisoning\n• Injuries from debris\n• Hypothermia\n• Stress and anxiety\n\n**Seek Medical Help If:**\n• Injured or in pain\n• Exposed to contaminated water\n• Difficulty breathing\n• Fever or illness\n• Skin rashes or infections\n• Mental health concerns\n\n**Prevention:**\n• Wash hands frequently\n• Drink only safe water\n• Wear protective equipment\n• Get tetanus shot if needed\n• Avoid mold exposure\n• Take breaks during cleanup\n\n**Mental Health:**\n• Disaster stress is normal\n• Talk to someone\n• Disaster Distress Helpline: 1-800-985-5990\n• Take care of yourself",
    quickActions: ['Emergency Help', 'After Flood', 'Safety Tips'],
  },
  {
    keywords: ['children', 'kids', 'family', 'pets', 'animals'],
    response: "👨‍👩‍👧‍👦 **Protecting Family & Pets:**\n\n**Children:**\n• Keep them informed (age-appropriate)\n• Never leave alone during flood\n• Teach them to recognize danger\n• Have family emergency plan\n• Practice evacuation\n• Comfort and reassure\n\n**Pets:**\n• Include in evacuation plans\n• Pet-friendly shelters list\n• Carriers, leashes, ID tags\n• Food, water, medications\n• Veterinary records\n• Recent photos\n• Never leave behind\n\n**Family Emergency Plan:**\n• Meeting locations\n• Out-of-area contact\n• Evacuation routes\n• Important documents\n• Emergency contacts\n• Practice regularly\n\n**Special Needs:**\n• Medications and equipment\n• Medical information\n• Caregiver contacts\n• Backup power for devices",
    quickActions: ['Emergency Kit', 'Evacuation', 'Safety Tips'],
  },
  {
    keywords: ['insurance', 'damage', 'claim', 'fema', 'assistance'],
    response: "💰 **Insurance & Financial Assistance:**\n\n**Flood Insurance:**\n• Standard homeowners insurance doesn't cover floods\n• National Flood Insurance Program (NFIP)\n• 30-day waiting period for coverage\n• Document everything\n\n**Filing Claims:**\n1. Contact insurance immediately\n2. Document all damage (photos/video)\n3. Make temporary repairs\n4. Keep all receipts\n5. Don't discard damaged items yet\n6. Cooperate with adjusters\n\n**FEMA Assistance:**\n• Register: DisasterAssistance.gov or 1-800-621-3362\n• Provide damage information\n• May include housing, repairs, other needs\n• Not a substitute for insurance\n\n**Other Resources:**\n• Small Business Administration loans\n• Red Cross assistance\n• Local relief organizations\n• Community support programs\n\n**Financial Tips:**\n• Keep receipts for everything\n• Track all expenses\n• Beware of scams\n• Verify contractor licenses",
    quickActions: ['After Flood', 'Emergency Help', 'Safety Tips'],
  },
];

export default function FloodChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your Flood Safety Assistant. I can provide guidance on flood safety, evacuation, emergency supplies, and recovery. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const findResponse = (userMessage: string): FloodKnowledge | null => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Find best match based on keyword matching
    let bestMatch: FloodKnowledge | null = null;
    let maxMatches = 0;

    for (const knowledge of floodKnowledge) {
      const matches = knowledge.keywords.filter(keyword => 
        lowerMessage.includes(keyword)
      ).length;

      if (matches > maxMatches) {
        maxMatches = matches;
        bestMatch = knowledge;
      }
    }

    return bestMatch;
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const response = findResponse(messageText);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response 
          ? response.response 
          : "I'm here to help with flood-related questions. You can ask me about:\n\n• Flood safety tips\n• Evacuation procedures\n• Emergency supplies\n• Water safety\n• Recovery and cleanup\n• Health concerns\n• Family and pet safety\n• Insurance and assistance\n\nWhat would you like to know?",
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);

      // Add quick action buttons if available
      if (response?.quickActions) {
        setTimeout(() => {
          const quickActionsMessage: Message = {
            id: (Date.now() + 2).toString(),
            text: '__QUICK_ACTIONS__',
            sender: 'bot',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, quickActionsMessage]);
        }, 300);
      }
    }, 800);
  };

  const handleQuickAction = (action: string) => {
    handleSendMessage(action);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50 hover:scale-110 transition-transform"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl z-50 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 bg-primary text-primary-foreground rounded-t-lg">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <CardTitle className="text-lg">Flood Safety Assistant</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages Area */}
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => {
                  if (message.text === '__QUICK_ACTIONS__') {
                    return (
                      <div key={message.id} className="flex gap-2 flex-wrap">
                        {['Safety Tips', 'Evacuation', 'Emergency Kit', 'After Flood'].map((action) => (
                          <Button
                            key={action}
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuickAction(action)}
                            className="text-xs"
                          >
                            {action}
                          </Button>
                        ))}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          message.sender === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        {message.sender === 'bot' && (
                          <Badge variant="secondary" className="mb-2 text-xs">
                            <Bot className="h-3 w-3 mr-1" />
                            Assistant
                          </Badge>
                        )}
                        <p className="text-sm whitespace-pre-line">{message.text}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-lg px-4 py-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about flood safety..."
                  className="flex-1"
                />
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim() || isTyping}
                  size="icon"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Ask me about safety, evacuation, supplies, or recovery
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
