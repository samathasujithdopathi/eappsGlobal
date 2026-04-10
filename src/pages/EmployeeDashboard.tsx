import React, { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { Clock, CheckCircle2, PlayCircle, UploadCloud, Image as ImageIcon, Loader2, BrainCircuit } from 'lucide-react';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { toast } from 'sonner';

export default function EmployeeDashboard() {
  const { userData } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [prompt, setPrompt] = useState('');
  const [imageSize, setImageSize] = useState('1K');
  const [generating, setGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const [thinkingPrompt, setThinkingPrompt] = useState('');
  const [thinkingResult, setThinkingResult] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    if (!userData) return;
    
    const q = query(collection(db, 'tasks'), where('assignedTo', '==', userData.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, [userData]);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'in-progress': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'review': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'approved': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  const handleGenerateImage = async () => {
    if (!prompt) {
      toast.error('Please enter a prompt');
      return;
    }
    
    setGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: imageSize as "1K" | "2K" | "4K"
          }
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          const imageUrl = `data:image/png;base64,${base64EncodeString}`;
          setGeneratedImage(imageUrl);
          foundImage = true;
          toast.success('Image generated successfully!');
          break;
        }
      }
      
      if (!foundImage) {
        toast.error('Failed to generate image. Please try again.');
      }
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error('Error generating image');
    } finally {
      setGenerating(false);
    }
  };

  const handleComplexQuery = async () => {
    if (!thinkingPrompt) {
      toast.error('Please enter a complex query');
      return;
    }

    setIsThinking(true);
    setThinkingResult('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: thinkingPrompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });
      
      setThinkingResult(response.text || 'No response generated.');
    } catch (error) {
      console.error('Error with complex query:', error);
      toast.error('Failed to process complex query');
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <DashboardLayout title="Employee Workspace">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">My Tasks</h2>
          <p className="text-zinc-400 mt-1">Manage your assigned work and submit deliverables.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">To Do</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{tasks.filter(t => t.status === 'pending').length}</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-400">{tasks.filter(t => t.status === 'in-progress').length}</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">In Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-400">{tasks.filter(t => t.status === 'review').length}</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-400">{tasks.filter(t => t.status === 'approved').length}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="bg-zinc-900 border-zinc-800 mb-6">
          <TabsTrigger value="active" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">Active Tasks</TabsTrigger>
          <TabsTrigger value="ai-tools" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">AI Tools</TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">Completed</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="space-y-4">
          {tasks.filter(t => ['pending', 'in-progress', 'rejected'].includes(t.status)).length === 0 ? (
            <div className="text-center py-12 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/50">
              <CheckCircle2 className="mx-auto h-12 w-12 text-zinc-600 mb-4" />
              <h3 className="text-lg font-medium text-zinc-200">All caught up!</h3>
              <p className="text-zinc-400 mt-1">You have no active tasks assigned to you right now.</p>
            </div>
          ) : (
            tasks.filter(t => ['pending', 'in-progress', 'rejected'].includes(t.status)).map(task => (
              <Card key={task.id} className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-colors">
                <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">Task #{task.id.slice(0, 6)}</h3>
                      <Badge variant="outline" className={getStatusColor(task.status)}>
                        {task.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                      {task.status === 'rejected' && (
                         <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20">
                           Needs Revision
                         </Badge>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400 line-clamp-2 mb-3">{task.description}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="bg-zinc-800 text-zinc-300 hover:bg-zinc-700">{task.skillUsed}</Badge>
                      <Badge variant="secondary" className="bg-zinc-800 text-zinc-300 hover:bg-zinc-700">{task.toolsUsed}</Badge>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 w-full md:w-auto min-w-[140px]">
                    {task.status === 'pending' && (
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                        <PlayCircle className="mr-2 h-4 w-4" /> Start Work
                      </Button>
                    )}
                    {(task.status === 'in-progress' || task.status === 'rejected') && (
                      <Button className="bg-indigo-600 hover:bg-indigo-700 text-white w-full">
                        <UploadCloud className="mr-2 h-4 w-4" /> Submit Work
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="ai-tools" className="space-y-6">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-purple-400" />
                Advanced AI Strategist
              </CardTitle>
              <CardDescription className="text-zinc-400">
                Use high-level reasoning to solve complex marketing, automation, or coding problems.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <Textarea 
                  placeholder="Describe your complex problem or strategy request..." 
                  value={thinkingPrompt}
                  onChange={(e) => setThinkingPrompt(e.target.value)}
                  className="bg-zinc-950 border-zinc-800 text-white min-h-[100px]"
                />
                <div className="flex justify-end">
                  <Button 
                    onClick={handleComplexQuery} 
                    disabled={isThinking || !thinkingPrompt}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    {isThinking ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <BrainCircuit className="w-4 h-4 mr-2" />}
                    Analyze & Strategize
                  </Button>
                </div>
                {thinkingResult && (
                  <div className="mt-4 p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 whitespace-pre-wrap text-sm">
                    {thinkingResult}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-indigo-400" />
                AI Image Generator
              </CardTitle>
              <CardDescription className="text-zinc-400">
                Generate high-quality images for your marketing campaigns using Gemini 3 Pro Image.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <Input 
                    placeholder="Describe the image you want to generate..." 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="bg-zinc-950 border-zinc-800 text-white"
                  />
                </div>
                <Select value={imageSize} onValueChange={setImageSize}>
                  <SelectTrigger className="w-full md:w-[180px] bg-zinc-950 border-zinc-800 text-white">
                    <SelectValue placeholder="Select Size" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                    <SelectItem value="1K">1K Resolution</SelectItem>
                    <SelectItem value="2K">2K Resolution</SelectItem>
                    <SelectItem value="4K">4K Resolution</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  onClick={handleGenerateImage} 
                  disabled={generating || !prompt}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {generating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <ImageIcon className="w-4 h-4 mr-2" />}
                  Generate
                </Button>
              </div>

              {generatedImage && (
                <div className="mt-6 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 flex justify-center">
                  <img src={generatedImage} alt="Generated" className="max-w-full h-auto max-h-[500px] object-contain" />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="completed">
          <div className="text-center py-12 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/50">
            <p className="text-zinc-400">No completed tasks yet.</p>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
