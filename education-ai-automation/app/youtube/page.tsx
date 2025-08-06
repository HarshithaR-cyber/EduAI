'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Search, Bell, User, Menu, Home, Compass, PlayCircle, Clock, ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, Play, Pause, Volume2, Settings, Maximize, Eye, Calendar } from 'lucide-react'

interface Video {
  id: string
  title: string
  channel: string
  channelAvatar: string
  thumbnail: string
  views: string
  uploadTime: string
  duration: string
  description: string
  likes: string
  dislikes: string
  subscribers: string
}

export default function YouTubePage() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isPlaying, setIsPlaying] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const videos: Video[] = [
    {
      id: '1',
      title: 'Learn React in 2024 - Complete Tutorial for Beginners',
      channel: 'CodeMaster',
      channelAvatar: '/placeholder.svg?height=40&width=40&text=CM',
      thumbnail: '/placeholder.svg?height=180&width=320&text=React+Tutorial',
      views: '1.2M views',
      uploadTime: '2 days ago',
      duration: '2:45:30',
      description: 'Complete React tutorial covering all the basics and advanced concepts you need to know in 2024.',
      likes: '45K',
      dislikes: '1.2K',
      subscribers: '2.1M'
    },
    {
      id: '2',
      title: 'Next.js 14 App Router - Everything You Need to Know',
      channel: 'WebDev Pro',
      channelAvatar: '/placeholder.svg?height=40&width=40&text=WP',
      thumbnail: '/placeholder.svg?height=180&width=320&text=Next.js+14',
      views: '856K views',
      uploadTime: '5 days ago',
      duration: '1:32:15',
      description: 'Deep dive into Next.js 14 App Router with practical examples and best practices.',
      likes: '32K',
      dislikes: '800',
      subscribers: '1.8M'
    },
    {
      id: '3',
      title: 'TypeScript Tips and Tricks Every Developer Should Know',
      channel: 'TypeScript Guru',
      channelAvatar: '/placeholder.svg?height=40&width=40&text=TG',
      thumbnail: '/placeholder.svg?height=180&width=320&text=TypeScript+Tips',
      views: '423K views',
      uploadTime: '1 week ago',
      duration: '45:22',
      description: 'Advanced TypeScript techniques that will make you a better developer.',
      likes: '18K',
      dislikes: '400',
      subscribers: '950K'
    },
    {
      id: '4',
      title: 'Building a Full Stack App with Supabase and React',
      channel: 'FullStack Academy',
      channelAvatar: '/placeholder.svg?height=40&width=40&text=FS',
      thumbnail: '/placeholder.svg?height=180&width=320&text=Supabase+React',
      views: '234K views',
      uploadTime: '3 days ago',
      duration: '3:12:45',
      description: 'Learn how to build a complete full-stack application using Supabase and React.',
      likes: '12K',
      dislikes: '300',
      subscribers: '1.2M'
    },
    {
      id: '5',
      title: 'CSS Grid vs Flexbox - When to Use Which?',
      channel: 'CSS Master',
      channelAvatar: '/placeholder.svg?height=40&width=40&text=CSS',
      thumbnail: '/placeholder.svg?height=180&width=320&text=CSS+Grid+Flexbox',
      views: '678K views',
      uploadTime: '1 week ago',
      duration: '28:17',
      description: 'Complete guide to understanding when to use CSS Grid vs Flexbox in your layouts.',
      likes: '25K',
      dislikes: '600',
      subscribers: '800K'
    },
    {
      id: '6',
      title: 'JavaScript ES2024 New Features Explained',
      channel: 'JS Weekly',
      channelAvatar: '/placeholder.svg?height=40&width=40&text=JS',
      thumbnail: '/placeholder.svg?height=180&width=320&text=ES2024+Features',
      views: '345K views',
      uploadTime: '4 days ago',
      duration: '52:33',
      description: 'Explore all the new JavaScript features coming in ES2024 with practical examples.',
      likes: '15K',
      dislikes: '250',
      subscribers: '1.5M'
    }
  ]

  const sidebarItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: Compass, label: 'Explore' },
    { icon: PlayCircle, label: 'Subscriptions' },
    { icon: Clock, label: 'Watch Later' },
  ]

  const VideoCard = ({ video }: { video: Video }) => (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => setSelectedVideo(video)}
    >
      <div className="relative">
        <img 
          src={video.thumbnail || "/placeholder.svg"} 
          alt={video.title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <Badge className="absolute bottom-2 right-2 bg-black/80 text-white">
          {video.duration}
        </Badge>
      </div>
      <CardContent className="p-3">
        <div className="flex gap-3">
          <Avatar className="w-9 h-9 flex-shrink-0">
            <AvatarImage src={video.channelAvatar || "/placeholder.svg"} />
            <AvatarFallback>{video.channel[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm line-clamp-2 mb-1">
              {video.title}
            </h3>
            <p className="text-gray-600 text-xs mb-1">{video.channel}</p>
            <p className="text-gray-500 text-xs">
              {video.views} • {video.uploadTime}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const VideoPlayer = ({ video }: { video: Video }) => (
    <div className="space-y-4">
      {/* Video Player */}
      <div className="relative bg-black rounded-lg overflow-hidden">
        <div className="aspect-video flex items-center justify-center">
          <img 
            src={video.thumbnail || "/placeholder.svg"} 
            alt={video.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              size="lg"
              className="rounded-full w-16 h-16"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {/* Video Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <div className="flex items-center gap-4 text-white">
            <Button variant="ghost" size="sm" className="text-white hover:text-white">
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <div className="flex-1 bg-white/20 h-1 rounded-full">
              <div className="bg-red-600 h-full w-1/3 rounded-full"></div>
            </div>
            <span className="text-sm">15:30 / {video.duration}</span>
            <Button variant="ghost" size="sm" className="text-white hover:text-white">
              <Volume2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-white">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-white">
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Video Info */}
      <div className="space-y-4">
        <h1 className="text-xl font-bold">{video.title}</h1>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="w-10 h-10">
              <AvatarImage src={video.channelAvatar || "/placeholder.svg"} />
              <AvatarFallback>{video.channel[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{video.channel}</p>
              <p className="text-sm text-gray-600">{video.subscribers} subscribers</p>
            </div>
            <Button className="ml-4">Subscribe</Button>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-gray-100 rounded-full">
              <Button variant="ghost" size="sm" className="rounded-l-full">
                <ThumbsUp className="h-4 w-4 mr-1" />
                {video.likes}
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <Button variant="ghost" size="sm" className="rounded-r-full">
                <ThumbsDown className="h-4 w-4 mr-1" />
                {video.dislikes}
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-1" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
            <Button variant="outline" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-4">
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {video.views}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {video.uploadTime}
            </span>
          </div>
          <p className="text-sm">{video.description}</p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-1">
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                <PlayCircle className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl">YouTube</span>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="flex">
              <Input
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-r-none border-r-0"
              />
              <Button className="rounded-l-none px-6">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Bell className="h-5 w-5" />
            </Button>
            <Avatar className="w-8 h-8">
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-64 border-r bg-white h-screen sticky top-16 overflow-y-auto">
            <div className="p-4 space-y-2">
              {sidebarItems.map((item, index) => (
                <Button
                  key={index}
                  variant={item.active ? "secondary" : "ghost"}
                  className="w-full justify-start"
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Button>
              ))}
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6">
          {selectedVideo ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <VideoPlayer video={selectedVideo} />
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold">Up next</h3>
                {videos
                  .filter(v => v.id !== selectedVideo.id)
                  .slice(0, 10)
                  .map(video => (
                    <div 
                      key={video.id}
                      className="flex gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                      onClick={() => setSelectedVideo(video)}
                    >
                      <div className="relative flex-shrink-0">
                        <img 
                          src={video.thumbnail || "/placeholder.svg"} 
                          alt={video.title}
                          className="w-40 h-24 object-cover rounded"
                        />
                        <Badge className="absolute bottom-1 right-1 text-xs bg-black/80 text-white">
                          {video.duration}
                        </Badge>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 mb-1">
                          {video.title}
                        </h4>
                        <p className="text-xs text-gray-600 mb-1">{video.channel}</p>
                        <p className="text-xs text-gray-500">
                          {video.views} • {video.uploadTime}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {videos.map(video => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
