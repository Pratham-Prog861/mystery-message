"use client";

import { MessageCard } from "@/components/MessageCard";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { Message } from "@/model/User";
import { ApiResponse } from "@/types/ApiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import {
  Loader2,
  RefreshCcw,
  Send,
  Copy,
  ExternalLink,
  ShieldCheck,
  Mail,
  Inbox,
  Sparkles,
  Lock,
} from "lucide-react";
import { User } from "next-auth";
import { useSession } from "next-auth/react";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AcceptMessageSchema } from "@/schemas/acceptMessageSchema";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function UserDashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSwitchLoading, setIsSwitchLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [composeContent, setComposeContent] = useState("");

  const { toast } = useToast();

  const { data: session } = useSession();

  const form = useForm({
    resolver: zodResolver(AcceptMessageSchema),
  });
  ``;
  const handleDeleteMessage = async (messageId: string) => {
    try {
      const response = await axios.delete<ApiResponse>(
        `/api/delete-message/${messageId}`,
      );
      toast({ title: "Success", description: response.data.message });
      setMessages(messages.filter((msg) => String(msg._id) !== messageId));
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast({
        title: "Failed",
        description:
          axiosError.response?.data.message ?? "Failed to delete message",
        variant: "destructive",
      });
    }
  };

  const handleClearAllMessages = () => {
    setMessages([]);
  };

  const { register, watch, setValue } = form;
  const acceptMessages = watch("acceptMessages");

  const fetchAcceptMessages = useCallback(async () => {
    setIsSwitchLoading(true);
    try {
      const response = await axios.get<ApiResponse>("/api/accept-messages");
      setValue("acceptMessages", response.data.isAcceptingMessages ?? false);
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast({
        title: "Error",
        description:
          axiosError.response?.data.message ?? "Failed to fetch settings",
        variant: "destructive",
      });
    } finally {
      setIsSwitchLoading(false);
    }
  }, [setValue, toast]);

  const fetchMessages = useCallback(
    async (refresh: boolean = false) => {
      setIsLoading(true);
      try {
        const response = await axios.get<ApiResponse>("/api/get-messages");
        setMessages(response.data.messages || []);
        if (refresh) {
          toast({
            title: "Refreshed",
            description: "Latest messages fetched",
          });
        }
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponse>;
        toast({
          title: "Error",
          description:
            axiosError.response?.data.message ?? "Failed to fetch messages",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    },
    [toast],
  );

  useEffect(() => {
    if (!session?.user) return;
    fetchMessages();
    fetchAcceptMessages();
  }, [session, fetchAcceptMessages, fetchMessages]);

  const handleSwitchChange = async () => {
    try {
      const response = await axios.post<ApiResponse>("/api/accept-messages", {
        acceptMessages: !acceptMessages,
      });
      setValue("acceptMessages", !acceptMessages);
      toast({
        title: response.data.message,
      });
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast({
        title: "Error",
        description:
          axiosError.response?.data.message ?? "Failed to update settings",
        variant: "destructive",
      });
    }
  };

  const handleSendMessage = async () => {
    if (!recipient || !composeContent) return;
    setIsSending(true);
    try {
      const response = await axios.post<ApiResponse>("/api/send-message", {
        username: recipient,
        content: composeContent,
      });
      toast({ title: "Success", description: response.data.message });
      setRecipient("");
      setComposeContent("");
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast({
        title: "Failed",
        description:
          axiosError.response?.data.message ?? "Failed to send message",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  if (!session?.user) return null;

  const { username } = session.user as User;
  const baseUrl = `${window.location.protocol}//${window.location.host}`;
  const profileUrl = `${baseUrl}/u/${username}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl);
    toast({ title: "Copied!", description: "Profile URL copied to clipboard" });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/3 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-10 relative z-10 p-6 md:p-12">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Your <span className="text-primary">Mystery</span> Hub
            </h1>
            <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
              Collect anonymous messages from friends, colleagues, or strangers. 
              Your identity stays hidden.
            </p>
          </div>
          
          <div className="flex items-center gap-4 p-2 bg-card rounded-2xl border border-border/50 shadow-sm">
            <div className="flex items-center gap-3 px-4 py-2">
              <div className={`w-2.5 h-2.5 rounded-full ${acceptMessages ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground/40'}`} />
              <span className="text-sm font-medium text-foreground">
                {acceptMessages ? 'Accepting Messages' : 'Messages Paused'}
              </span>
            </div>
            <Switch
              checked={acceptMessages ?? false}
              onCheckedChange={handleSwitchChange}
              disabled={isSwitchLoading}
              className="data-[state=checked]:bg-primary h-6 w-11"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-lg shadow-black/5 overflow-hidden">
              <div className="h-1 bg-linear-to-r from-primary via-primary/70 to-cyan-400/50" />
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-xl font-semibold flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" />
                      Your Secret Link
                    </CardTitle>
                    <CardDescription className="text-base">
                      Share this to receive anonymous feedback
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 bg-muted/30 rounded-xl p-2">
                  <div className="relative flex-1">
                    <Input
                      value={profileUrl}
                      readOnly
                      className="bg-transparent border-0 h-11 text-sm font-mono focus-visible:ring-1 focus-visible:ring-primary"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyToClipboard}
                    className="h-11 w-11 hover:bg-primary/10 hover:text-primary transition-all duration-200"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-11 w-11 border-border hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                    onClick={() => window.open(profileUrl, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Inbox className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Inbox</h2>
                  {messages.length > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[1.75rem] h-6 px-2 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                      {messages.length}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearAllMessages}
                    disabled={messages.length === 0 || isLoading}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    Clear All
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fetchMessages(true)}
                    disabled={isLoading}
                    className="gap-2 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                  >
                    <RefreshCcw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {messages.length > 0 ? (
                  messages.map((message, index) => (
                    <div 
                      key={message._id?.toString()} 
                      className="animate-in fade-in slide-in-from-bottom-2 duration-300"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <MessageCard
                        message={message}
                        onMessageDelete={(id) =>
                          setMessages(
                            messages.filter((m) => m._id?.toString() !== id),
                          )
                        }
                      />
                    </div>
                  ))
                ) : (
                  <Card className="col-span-full border-dashed border-border/50 bg-muted/20 flex flex-col items-center justify-center py-16">
                    <div className="p-4 rounded-2xl bg-primary/5 mb-4">
                      <Mail className="w-8 h-8 text-primary/40" />
                    </div>
                    <p className="text-lg font-medium text-foreground/60 mb-1">
                      No messages yet
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Share your link to start receiving secrets
                    </p>
                  </Card>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="border-border/50 bg-gradient-to-b from-card to-primary/5 shadow-xl shadow-primary/5 sticky top-6 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
              <div className="relative z-10">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Send className="w-4 h-4 text-primary" />
                    Send Anonymous Message
                  </CardTitle>
                  <CardDescription>
                    Surprise someone without revealing yourself
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2.5">
                    <label className="text-sm font-medium ml-1">Recipient Username</label>
                    <Input
                      placeholder="e.g. pratham_07"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="bg-muted/40 border-border/50 h-11 focus-visible:ring-primary focus-visible:border-primary/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <label className="text-sm font-medium ml-1">Your Message</label>
                    <Textarea
                      placeholder="Write something intriguing..."
                      className="min-h-[120px] bg-muted/40 border-border/50 resize-none focus-visible:ring-primary focus-visible:border-primary/50 transition-all"
                      value={composeContent}
                      onChange={(e) => setComposeContent(e.target.value)}
                    />
                  </div>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
                    onClick={handleSendMessage}
                    disabled={isSending || !recipient || !composeContent}
                  >
                    {isSending ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <>
                        <span>Send Anonymously</span>
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Your identity will remain hidden
                  </p>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
