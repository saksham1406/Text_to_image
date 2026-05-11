"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Loader as Loader2,
  Sparkles,
  Download,
  Copy,
  Check,
} from "lucide-react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    setLoading(true);
    setError("");
    setImageUrl("");

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image");
      }

      setImageUrl(data.imageUrl);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!imageUrl) return;

    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ai-generated-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-purple-100 dark:from-purple-950 dark:via-violet-950 dark:to-purple-900">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 mb-6 shadow-2xl">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
            AI Image Generator
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Transform your imagination into breathtaking visuals. Describe your
            vision and let AI bring it to life.
          </p>
        </div>

        <div className="space-y-8">
          <Card className="shadow-2xl border-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-3xl font-bold">
                Describe Your Vision
              </CardTitle>
              <CardDescription className="text-base mt-2">
                Be as detailed as you want - include style, mood, and
                composition
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-3">
                <label
                  htmlFor="prompt"
                  className="text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Your Prompt
                </label>
                <Textarea
                  id="prompt"
                  placeholder="Example: A futuristic cityscape at night with neon lights, cyberpunk style, ultra detailed, 8k resolution..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[180px] resize-none rounded-xl text-base p-4 border-2 border-purple-200 dark:border-purple-700 focus:border-purple-500 dark:focus:border-purple-400"
                  disabled={loading}
                />
                <div className="flex justify-between items-center">
                  <p className="text-xs text-slate-500 font-medium">
                    {prompt.length} characters
                  </p>
                  {prompt && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopyPrompt}
                      className="h-9 text-purple-600 hover:text-purple-700 hover:bg-purple-100 dark:text-purple-400 dark:hover:bg-purple-900"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 mr-1.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-1.5" />
                          Copy
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>

              {error && (
                <Alert
                  variant="destructive"
                  className="border-red-300 bg-red-50 dark:bg-red-950"
                >
                  <AlertDescription className="text-red-800 dark:text-red-200">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    Creating Your Masterpiece...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-3" />
                    Generate Image
                  </>
                )}
              </Button>

              <div className="pt-5 space-y-3 border-t border-slate-200 dark:border-slate-700">
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  Tips for best results:
                </h3>
                <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                  <li className="flex items-start">
                    <span className="mr-3 text-purple-600 dark:text-purple-400 font-bold">
                      ✨
                    </span>
                    <span>
                      Be specific: style, colors, lighting, and mood matter
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-purple-600 dark:text-purple-400 font-bold">
                      🎨
                    </span>
                    <span>Reference art styles or famous artists you like</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-purple-600 dark:text-purple-400 font-bold">
                      📐
                    </span>
                    <span>
                      Describe composition, perspective, and camera angles
                    </span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-2xl border-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-3xl font-bold">
                Your Creation
              </CardTitle>
              <CardDescription className="text-base mt-2">
                Watch your imagination come to life
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-purple-100 to-violet-100 dark:from-purple-900 dark:to-violet-900 border-2 border-purple-200 dark:border-purple-700">
                {loading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                    <Loader2 className="w-16 h-16 animate-spin text-purple-600 dark:text-purple-400 mb-4" />
                    <p className="text-base font-semibold text-slate-700 dark:text-slate-300">
                      Creating your masterpiece...
                    </p>
                  </div>
                )}

                {!loading && !imageUrl && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                    <div className="w-24 h-24 rounded-full bg-purple-100 dark:bg-purple-800 flex items-center justify-center mb-4">
                      <Sparkles className="w-12 h-12 text-purple-400 dark:text-purple-300" />
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-base font-medium">
                      Your AI-generated image will appear here
                    </p>
                  </div>
                )}

                {imageUrl && !loading && (
                  <>
                    <img
                      src={imageUrl}
                      alt="Generated"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 right-4">
                      <Button
                        onClick={handleDownload}
                        size="lg"
                        className="shadow-xl bg-white/95 hover:bg-white text-slate-900 font-bold rounded-lg"
                      >
                        <Download className="w-5 h-5 mr-2" />
                        Download
                      </Button>
                    </div>
                  </>
                )}
              </div>

              {imageUrl && !loading && (
                <div className="mt-5 p-4 bg-purple-50 dark:bg-purple-900/30 rounded-xl border border-purple-200 dark:border-purple-700">
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-bold mb-2 uppercase tracking-wide">
                    Prompt Used
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {prompt}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <Card className="inline-block shadow-xl border-0 bg-gradient-to-r from-purple-100 to-violet-100 dark:from-purple-900/40 dark:to-violet-900/40 rounded-2xl">
            <CardContent className="p-6">
              <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                ✨ Powered by OpenAI DALL-E 3 • High-quality 1024x1024 images
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
