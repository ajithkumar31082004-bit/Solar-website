import React from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { Calendar, Clock, User, ArrowLeft, ThumbsUp, Share2 } from 'lucide-react'
import Button from '@/components/ui/Button'

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()

  const post = {
    title: 'Complete Guide to PM-KUSUM Solar Subsidy Scheme 2024',
    category: 'Government Subsidy',
    date: '15 March 2024',
    readTime: '6 min read',
    author: 'Rohan Sharma (Solar Policy Expert)',
    content: `
      The PM-KUSUM (Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan) scheme represents one of India's largest renewable energy initiatives.
      
      ### Key Highlights of the Scheme:
      1. **Component A**: Setting up 10,000 MW of Decentralized Grid Connected Renewable Energy Power Plants on barren/fallow land.
      2. **Component B**: Installation of 20 Lakh Standalone Solar Powered Agriculture Pumps.
      3. **Component C**: Solarisation of 15 Lakh Grid Connected Agriculture Pumps.

      ### How to Apply for Rooftop Subsidy:
      - Register on the National Portal for Rooftop Solar (solarrooftop.gov.in).
      - Select SolarTech as your DISCOM-empanelled vendor.
      - Receive direct benefit transfer (DBT) subsidy straight to your bank account within 30 days of commissioning.
    `,
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-28 pb-16 bg-[var(--bg-primary)]">
      <div className="container-custom px-4 max-w-4xl">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-bold text-[#FDB813] mb-6 hover:underline">
          <ArrowLeft size={14} /> Back to Articles
        </Link>

        <span className="tag-solar text-xs mb-3 inline-block uppercase">{post.category}</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)] mb-4 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-xs text-[var(--text-muted)] border-b border-[var(--border-color)] pb-6 mb-8">
          <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
          <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
          <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
        </div>

        <div className="glass-card p-8 lg:p-12 space-y-6 text-[var(--text-secondary)] leading-relaxed whitespace-pre-line text-sm sm:text-base">
          {post.content}
        </div>
      </div>
    </motion.div>
  )
}

export default BlogPost
