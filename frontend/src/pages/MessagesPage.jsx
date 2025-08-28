import React, { useState } from "react";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { 
  Send, 
  Search, 
  Phone, 
  Video, 
  MoreHorizontal,
  Paperclip,
  Image as ImageIcon,
  Star,
  DollarSign
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

const MessagesPage = () => {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  const conversations = [
    {
      id: 1,
      participant: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        isHost: true,
        isOnline: true
      },
      listing: {
        title: "Luxurious Beachfront Villa",
        location: "Malibu, California",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=100&h=100&fit=crop"
      },
      lastMessage: {
        text: "Great! I've sent you the check-in instructions. Looking forward to hosting you!",
        time: "2:30 PM",
        isFromUser: false
      },
      unreadCount: 0,
      status: "confirmed"
    },
    {
      id: 2,
      participant: {
        name: "Michael Chen",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
        isHost: true,
        isOnline: false
      },
      listing: {
        title: "Cozy Mountain Cabin",
        location: "Aspen, Colorado",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=100&h=100&fit=crop"
      },
      lastMessage: {
        text: "Hi! Is the fireplace available during our stay?",
        time: "Yesterday",
        isFromUser: true
      },
      unreadCount: 1,
      status: "pending"
    },
    {
      id: 3,
      participant: {
        name: "Emma Wilson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop",
        isHost: false,
        isOnline: true
      },
      listing: null, // Guest inquiry
      lastMessage: {
        text: "Thank you so much for the amazing stay! We had a wonderful time.",
        time: "3 days ago",
        isFromUser: false
      },
      unreadCount: 0,
      status: "completed"
    }
  ];

  const messages = selectedConversation ? [
    {
      id: 1,
      text: "Hi Sarah! I'm excited about our upcoming stay at your beautiful villa.",
      time: "10:15 AM",
      isFromUser: true
    },
    {
      id: 2,
      text: "Hello! Thank you for booking. I'm excited to host you! Do you have any questions about the property?",
      time: "10:30 AM", 
      isFromUser: false
    },
    {
      id: 3,
      text: "Yes, I was wondering about the check-in process and if there are any local restaurant recommendations?",
      time: "10:45 AM",
      isFromUser: true
    },
    {
      id: 4,
      text: "Of course! Check-in is anytime after 3 PM - I'll send you detailed instructions closer to your arrival date. For restaurants, I highly recommend The Sunset Grill for seafood and Malibu Farm for brunch!",
      time: "11:00 AM",
      isFromUser: false
    },
    {
      id: 5,
      text: "Perfect! One more question - is there parking available?",
      time: "2:15 PM",
      isFromUser: true
    },
    {
      id: 6,
      text: "Great! I've sent you the check-in instructions. Looking forward to hosting you!",
      time: "2:30 PM",
      isFromUser: false
    }
  ] : [];

  const sendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      // Add message logic here
      setNewMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[calc(100vh-12rem)] flex">
          {/* Conversations Sidebar */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <h1 className="text-2xl font-semibold text-gray-900 mb-4">Messages</h1>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input 
                  placeholder="Search messages"
                  className="pl-10 rounded-lg"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedConversation?.id === conversation.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={conversation.participant.avatar} />
                        <AvatarFallback>{conversation.participant.name[0]}</AvatarFallback>
                      </Avatar>
                      {conversation.participant.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-gray-900 truncate">
                            {conversation.participant.name}
                          </h3>
                          {conversation.participant.isHost && (
                            <Badge variant="outline" className="text-xs">Host</Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500">
                            {conversation.lastMessage.time}
                          </span>
                          {conversation.unreadCount > 0 && (
                            <Badge className="bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center p-0">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {conversation.listing && (
                        <p className="text-sm text-gray-600 mb-1 truncate">
                          {conversation.listing.title}
                        </p>
                      )}

                      <p className="text-sm text-gray-700 truncate">
                        {conversation.lastMessage.text}
                      </p>

                      <div className="mt-2">
                        <Badge 
                          variant={
                            conversation.status === "confirmed" ? "default" :
                            conversation.status === "pending" ? "secondary" : "outline"
                          }
                          className="text-xs"
                        >
                          {conversation.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Thread */}
          {selectedConversation ? (
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={selectedConversation.participant.avatar} />
                    <AvatarFallback>{selectedConversation.participant.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="font-semibold text-gray-900">
                      {selectedConversation.participant.name}
                    </h2>
                    {selectedConversation.listing && (
                      <p className="text-sm text-gray-600">
                        {selectedConversation.listing.title}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Phone size={16} />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Video size={16} />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="sm" variant="outline">
                        <MoreHorizontal size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Star size={14} className="mr-2" />
                        View listing
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <DollarSign size={14} className="mr-2" />
                        Send money
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isFromUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        message.isFromUser
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.isFromUser ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Paperclip size={16} />
                  </Button>
                  <Button size="sm" variant="outline">
                    <ImageIcon size={16} />
                  </Button>
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1"
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <Button 
                    onClick={sendMessage}
                    className="bg-blue-500 hover:bg-blue-600"
                    disabled={!newMessage.trim()}
                  >
                    <Send size={16} />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Select a conversation
                </h2>
                <p className="text-gray-600">
                  Choose a conversation from the sidebar to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;