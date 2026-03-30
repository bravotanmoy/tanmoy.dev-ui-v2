"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Play, Pause, SkipBack, SkipForward, Volume2, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tracks = [
  {
    title: "Sunday Suspense: Aranyer Dinratri",
    artist: "Satyajit Ray | Radio Mirchi",
    duration: "45:20",
    cover: "https://images.unsplash.com/photo-1543364195-077a16c30ff3?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    title: "Sunday Suspense: Baksho Rahasya",
    artist: "Feluda | Satyajit Ray",
    duration: "1:15:00",
    cover: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    title: "Sunday Suspense: Professor Shonku",
    artist: "Satyajit Ray",
    duration: "38:45",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&h=200&auto=format&fit=crop",
  },
]

export function Literature() {
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [currentTrack, setCurrentTrack] = React.useState(0)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-card rounded-[2.5rem] border p-8 md:p-12 shadow-xl overflow-hidden relative group">
        {/* Glow Effect */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Track List */}
        <div className="space-y-4 relative z-10">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-6">
            <Headphones className="w-4 h-4" />
            <span>Audio Collection</span>
          </div>
          
          {tracks.map((track, index) => (
            <motion.div
              key={track.title}
              onClick={() => setCurrentTrack(index)}
              className={cn(
                "flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all",
                currentTrack === index 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted"
              )}
              whileHover={{ x: 5 }}
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-muted">
                <img src={track.cover} alt={track.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold truncate text-sm">{track.title}</h4>
                <p className={cn(
                  "text-xs truncate",
                  currentTrack === index ? "text-primary-foreground/70" : "text-muted-foreground"
                )}>
                  {track.artist}
                </p>
              </div>
              <span className="text-xs font-mono opacity-60">{track.duration}</span>
            </motion.div>
          ))}
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center text-center p-6 md:p-8 rounded-3xl bg-muted/30 border border-border/50 relative z-10">
          <motion.div
            key={currentTrack}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mb-8 border-4 border-background shadow-2xl relative"
          >
            <img src={tracks[currentTrack].cover} alt="Now Playing" className="w-full h-full object-cover" />
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                <div className="flex gap-1 items-end h-8">
                  <motion.div animate={{ height: [10, 24, 12] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1 bg-primary rounded-full" />
                  <motion.div animate={{ height: [24, 10, 24] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-primary rounded-full" />
                  <motion.div animate={{ height: [12, 24, 10] }} transition={{ repeat: Infinity, duration: 0.7 }} className="w-1 bg-primary rounded-full" />
                </div>
              </div>
            )}
          </motion.div>

          <h3 className="text-xl font-bold mb-2 line-clamp-1">{tracks[currentTrack].title}</h3>
          <p className="text-muted-foreground text-sm mb-8">{tracks[currentTrack].artist}</p>

          <div className="w-full bg-muted rounded-full h-1.5 mb-8 overflow-hidden">
            <motion.div 
              className="bg-primary h-full w-1/3" 
              animate={isPlaying ? { width: ["33%", "45%"] } : {}}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            />
          </div>

          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" className="rounded-full">
              <SkipBack className="w-6 h-6" />
            </Button>
            <Button 
              size="icon" 
              className="w-14 h-14 rounded-full shadow-lg hover:scale-105 transition-transform"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <SkipForward className="w-6 h-6" />
            </Button>
          </div>
          
          <div className="flex items-center gap-2 mt-8 text-muted-foreground">
            <Volume2 className="w-4 h-4" />
            <div className="w-20 bg-muted rounded-full h-1 overflow-hidden">
              <div className="bg-muted-foreground/30 h-full w-3/4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
