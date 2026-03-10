"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCompletion } from "@ai-sdk/react";
import axios, { type AxiosError } from "axios";
import {
  ArrowRight,
  Ghost,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { MessageSchema } from "@/schemas/messageSchema";
import type { ApiResponse } from "@/types/ApiResponse";

const specialChar = "||";

const parseStringMessages = (messageString: string): string[] => {
  return messageString.split(specialChar);
};

const initialMessageString =
  "What's your favorite movie?||Do you have any pets?||What's your dream job?";

export default function SendMessage() {
  const params = useParams<{ username: string }>();
  const username = params.username;

  const {
    complete,
    completion,
    isLoading: isSuggestLoading,
    error,
  } = useCompletion({
    api: "/api/suggest-messages",
    initialCompletion: initialMessageString,
  });

  const form = useForm<z.infer<typeof MessageSchema>>({
    resolver: zodResolver(MessageSchema),
  });

  const messageContent = form.watch("content");

  const handleMessageClick = (message: string) => {
    form.setValue("content", message);
  };

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: z.infer<typeof MessageSchema>) => {
    setIsLoading(true);
    try {
      const response = await axios.post<ApiResponse>("/api/send-message", {
        ...data,
        username,
      });

      toast({
        title: response.data.message,
        variant: "default",
      });
      form.reset({ ...form.getValues(), content: "" });
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast({
        title: "Error",
        description:
          axiosError.response?.data.message ?? "Failed to sent message",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchSuggestedMessages = async () => {
    try {
      complete("");
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const suggestedMessages = parseStringMessages(completion);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10 p-6 md:p-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 mb-6">
            <Ghost className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Send a <span className="text-primary">Secret</span> Message
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
            Leave an anonymous message for{" "}
            <span className="font-semibold text-foreground">@{username}</span>.
            Your identity will remain hidden.
          </p>
        </div>

        <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-xl shadow-black/5 overflow-hidden mb-8">
          <div className="h-1 bg-gradient-to-r from-primary via-primary/70 to-cyan-400/50" />
          <CardContent className="pt-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-medium ml-1">
                        Your Message
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Write something intriguing..."
                          className="min-h-[140px] bg-muted/40 border-border/50 resize-none focus-visible:ring-primary focus-visible:border-primary/50 transition-all text-base"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isLoading || !messageContent}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 text-base transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Anonymously
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-5 mb-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="font-medium">Need inspiration?</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={fetchSuggestedMessages}
              disabled={isSuggestLoading}
              className="text-primary hover:bg-primary/10 transition-colors"
            >
              {isSuggestLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                  Generate Ideas
                </>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {error ? (
              <p className="text-destructive text-sm col-span-full">
                {error.message}
              </p>
            ) : (
              suggestedMessages.map((message, index) => (
                <button
                  key={index}
                  onClick={() => handleMessageClick(message)}
                  className="p-4 text-left text-sm bg-muted/40 hover:bg-primary/10 border border-border/50 hover:border-primary/30 rounded-xl transition-all duration-200 hover:shadow-md group"
                >
                  <MessageCircle className="w-4 h-4 text-muted-foreground mb-2 group-hover:text-primary transition-colors" />
                  <span className="line-clamp-2">{message}</span>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border/50" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-4 text-muted-foreground">or</span>
          </div>
        </div>

        <div className="mt-8 text-center p-6 bg-gradient-to-b from-primary/5 to-transparent rounded-2xl border border-primary/10">
          <h3 className="font-semibold text-lg mb-2">
            Want your own message board?
          </h3>
          <p className="text-muted-foreground text-sm mb-5">
            Create an account and start collecting anonymous messages from
            friends.
          </p>
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-11 px-6 rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Create Your Account
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
