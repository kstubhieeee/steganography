"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ImageUpload } from "@/components/image-upload"
import { EncodeForm } from "@/components/encode-form"
import { DecodeForm } from "@/components/decode-form"
import { useToast } from "@/hooks/use-toast"
import { Shield, Lock, Unlock, Eye, Github, Zap, Database, AlertTriangle } from "lucide-react"

export default function Home() {
  const [encodeImage, setEncodeImage] = useState<File | null>(null)
  const [decodeImage, setDecodeImage] = useState<File | null>(null)
  const [isEncoding, setIsEncoding] = useState(false)
  const [isDecoding, setIsDecoding] = useState(false)
  const [encodedImage, setEncodedImage] = useState<string | null>(null)
  const [decodedMessage, setDecodedMessage] = useState<string | null>(null)
  const [detectionResult, setDetectionResult] = useState<{ status: string; confidence: number } | null>(null)
  const { toast } = useToast()

  const handleEncode = async (message: string, password: string) => {
    if (!encodeImage) return

    setIsEncoding(true)
    setEncodedImage(null)

    try {
      const formData = new FormData()
      formData.append('image', encodeImage)
      formData.append('message', message)
      formData.append('password', password || 'default-key')

      const response = await fetch('/api/encode', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const blob = await response.blob()
        const imageUrl = URL.createObjectURL(blob)
        setEncodedImage(imageUrl)
        toast({
          title: "Encoding Successful! 🎉",
          description: "Your message has been successfully encrypted and hidden in the image.",
          variant: "success"
        })
      } else {
        const errorData = await response.json()
        toast({
          title: "Encoding Failed",
          description: errorData.error || 'Unknown error occurred during encoding',
          variant: "destructive"
        })
      }
    } catch (error) {
      console.error('Encoding failed:', error)
      toast({
        title: "Network Error",
        description: 'Please ensure the backend server is running on port 5000',
        variant: "destructive"
      })
    }
    setIsEncoding(false)
  }

  const handleDecode = async (password: string) => {
    if (!decodeImage) return

    setIsDecoding(true)
    setDecodedMessage(null)
    setDetectionResult(null)

    try {
      const formData = new FormData()
      formData.append('image', decodeImage)
      formData.append('password', password || 'default-key')

      const response = await fetch('/api/decode', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const result = await response.json()
        setDecodedMessage(result.message)
        const detection = {
          status: result.detection.suspicious ? 'Suspicious' : 'Clean',
          confidence: result.detection.confidence * 100
        }
        setDetectionResult(detection)

        toast({
          title: detection.status === 'Suspicious' ? "Hidden Content Detected! 🔍" : "Analysis Complete ✅",
          description: detection.status === 'Suspicious'
            ? `Steganographic content found with ${detection.confidence.toFixed(1)}% confidence`
            : `Image appears clean with ${detection.confidence.toFixed(1)}% confidence`,
          variant: detection.status === 'Suspicious' ? "warning" : "success"
        })
      } else {
        const errorData = await response.json()
        toast({
          title: "Decoding Failed",
          description: errorData.error || 'Unknown error occurred during decoding',
          variant: "destructive"
        })
      }
    } catch (error) {
      console.error('Decoding failed:', error)
      toast({
        title: "Network Error",
        description: 'Please ensure the backend server is running on port 5000',
        variant: "destructive"
      })
    }
    setIsDecoding(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-primary/10 cyber-glow">
              <Shield className="h-8 w-8 cyber-text-green" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text ">
              Stegano-Secure
            </h1>
          </div>
          <p className="text-xl text-muted-foreground mb-2">
            Advanced Steganography & ML Detection Platform
          </p>
          <p className="text-sm cyber-text-blue">
            AES Encryption • LSB Steganography • Machine Learning Detection
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="cyber-border hover:cyber-glow transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Lock className="h-5 w-5 cyber-text-green" />
                </div>
                <div>
                  <p className="font-medium">AES Encryption</p>
                  <Badge variant="success" className="text-xs mt-1">256-bit</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cyber-border hover:cyber-glow transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <Eye className="h-5 w-5 cyber-text-blue" />
                </div>
                <div>
                  <p className="font-medium">ML Detection</p>
                  <Badge variant="warning" className="text-xs mt-1">AI-powered</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cyber-border hover:cyber-glow transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Database className="h-5 w-5 cyber-text-green" />
                </div>
                <div>
                  <p className="font-medium">Multi-Format</p>
                  <Badge variant="outline" className="text-xs mt-1">5 types</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cyber-border hover:cyber-glow transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <Zap className="h-5 w-5 cyber-text-blue" />
                </div>
                <div>
                  <p className="font-medium">Fast Processing</p>
                  <Badge variant="warning" className="text-xs mt-1">Real-time</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Alert className="mb-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <span className="font-medium">Security Notice:</span> This is a demonstration tool. Do not use with sensitive data in production environments.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="encode" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="encode" className="flex items-center gap-2">
              <Lock className="h-4 w-4" />
              Encode
            </TabsTrigger>
            <TabsTrigger value="decode" className="flex items-center gap-2">
              <Unlock className="h-4 w-4" />
              Decode
            </TabsTrigger>
          </TabsList>

          <TabsContent value="encode" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ImageUpload
                onImageSelect={setEncodeImage}
                selectedImage={encodeImage}
                title="Select Cover Image"
                description="Choose an image to hide your secret message"
              />
              <EncodeForm
                selectedImage={encodeImage}
                onEncode={handleEncode}
                isProcessing={isEncoding}
                encodedImage={encodedImage}
              />
            </div>
          </TabsContent>

          <TabsContent value="decode" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ImageUpload
                onImageSelect={setDecodeImage}
                selectedImage={decodeImage}
                title="Select Stego Image"
                description="Upload image containing hidden message"
              />
              <DecodeForm
                selectedImage={decodeImage}
                onDecode={handleDecode}
                isProcessing={isDecoding}
                decodedMessage={decodedMessage}
                detectionResult={detectionResult}
              />
            </div>
          </TabsContent>
        </Tabs>

        <footer className="mt-16 pt-8 border-t border-border text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-5 w-5 cyber-text-green" />
            <span className="text-sm cyber-text-green font-medium">Stegano-Secure</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Professional steganography tool for cybersecurity applications
          </p>
        </footer>
      </div>
    </div>
  )
}
