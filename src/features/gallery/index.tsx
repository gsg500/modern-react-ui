import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Download } from 'lucide-react'
import { Button } from '../../components/ui/button'

const tags = ['Natureza', 'Cidade', 'Abstrato', 'Pessoas', 'Tecnologia']

export function GalleryPage() {
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const images = useMemo(
    () => Array.from({ length: 24 }).map((_, i) => ({
      id: i + 1,
      src: `https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&w=800&q=60`,
      alt: `Imagem ${i + 1}`,
      tags: tags.slice(0, Math.floor(Math.random() * 3) + 1),
    })),
    []
  )

  const filteredImages = images.filter(img => {
    const matchesSearch = img.alt.toLowerCase().includes(search.toLowerCase())
    const matchesTag = !selectedTag || img.tags.includes(selectedTag)
    return matchesSearch && matchesTag
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        className="glass rounded-card p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Galeria</h2>
          <Button className="flex items-center gap-2">
            <Download size={16} />
            Exportar
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Buscar imagens..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 ring-1 ring-white/10 rounded-lg focus:outline-none focus:ring-accent/50"
            />
          </div>
          <div className="flex gap-2">
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedTag === tag 
                    ? 'bg-accent text-black' 
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
        <AnimatePresence>
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="mb-4 break-inside-avoid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="glass rounded-card overflow-hidden group cursor-pointer">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onClick={() => setSelectedImage(image.src)}
                />
                <div className="p-3">
                  <div className="text-sm font-medium mb-2">{image.alt}</div>
                  <div className="flex flex-wrap gap-1">
                    {image.tags.map(tag => (
                      <span 
                        key={tag}
                        className="px-2 py-1 bg-white/10 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div
              className="relative max-w-4xl max-h-[90vh] glass rounded-modal overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <h3 className="text-lg font-semibold">Visualização</h3>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-4">
                <img 
                  src={selectedImage} 
                  alt="Preview"
                  className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default GalleryPage