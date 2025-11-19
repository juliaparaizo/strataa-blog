'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PostCardProps } from '../../types/blog';

export function PostCard({ 
  slug, 
  title, 
  excerpt, 
  date, 
  section = "Insight", 
  tags,
  showRedRule = true 
}: PostCardProps) {
  return (
    <div>
      {/* Red horizontal rule */}
      {showRedRule && <div className="w-full h-px bg-strata-red mb-16 md:mb-20"></div>}
      
      <article className="pb-20 md:pb-24 space-y-10">
        {/* Label row: Section + Date */}
        <motion.div 
          className="flex items-center space-x-8 text-xs font-futura font-medium tracking-[0.15em] uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <span className="text-gray-900">{section}</span>
          <span className="text-gray-500">{date}</span>
        </motion.div>
        
        {/* Title */}
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link 
            href={`/insights/${slug}`}
            className="group font-futura text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-strata-red leading-[0.9] transition-all duration-300 block hover:text-gray-900 uppercase"
          >
            <span className="bg-gradient-to-r from-strata-red to-strata-red group-hover:from-gray-900 group-hover:to-gray-900 bg-[length:0%_2px] group-hover:bg-[length:100%_2px] bg-left-bottom bg-no-repeat transition-all duration-500 pb-1">
              {title}
            </span>
          </Link>
        </motion.h3>
        
        {/* Excerpt */}
        <motion.p 
          className="font-futura text-lg md:text-xl text-gray-600 leading-[1.7] md:leading-[1.8] max-w-4xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {excerpt}
        </motion.p>
        
        {/* Tags */}
        <motion.div 
          className="flex flex-wrap gap-4 pt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          {tags.map((tag, index) => (
            <motion.span
              key={tag}
              className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-adobe font-medium bg-gray-50 text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 border border-gray-100 hover:border-gray-200"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </article>
    </div>
  );
}
