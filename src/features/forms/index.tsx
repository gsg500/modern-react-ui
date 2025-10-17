import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Upload, Check } from 'lucide-react'
import { Button } from '../../components/ui/button'

const schema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  telefone: z.string().min(10, 'Telefone deve ter pelo menos 10 dígitos'),
  empresa: z.string().min(2, 'Empresa deve ter pelo menos 2 caracteres'),
  cargo: z.string().min(2, 'Cargo deve ter pelo menos 2 caracteres'),
  newsletter: z.boolean().optional(),
  termos: z.boolean().refine(val => val === true, 'Você deve aceitar os termos'),
  arquivo: z.any().optional(),
})

type FormData = z.infer<typeof schema>

const steps = [
  { id: 1, title: 'Informações Pessoais', description: 'Dados básicos' },
  { id: 2, title: 'Informações Profissionais', description: 'Empresa e cargo' },
  { id: 3, title: 'Preferências', description: 'Configurações finais' },
]

export function FormsPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const { register, handleSubmit, formState: { errors, isValid }, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  })

  // const watchedValues = watch()

  const onSubmit = async () => {
    setIsSubmitting(true)
    // Simular envio
    await new Promise(resolve => setTimeout(resolve, 2000))
    alert('Formulário enviado com sucesso!')
    setIsSubmitting(false)
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const files = e.dataTransfer.files
    if (files && files[0]) {
      setValue('arquivo', files[0])
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Steps */}
      <motion.div 
        className="glass rounded-card p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step.id 
                    ? 'bg-accent text-black' 
                    : 'bg-white/10 text-muted'
                }`}>
                  {currentStep > step.id ? <Check size={16} /> : step.id}
                </div>
                <div className="ml-3">
                  <div className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-white' : 'text-muted'
                  }`}>
                    {step.title}
                  </div>
                  <div className="text-xs text-muted">{step.description}</div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-12 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-accent' : 'bg-white/10'
                }`} />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Form */}
      <motion.form 
        onSubmit={handleSubmit(onSubmit)}
        className="glass rounded-card p-6 space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Step 1: Informações Pessoais */}
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold">Informações Pessoais</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-1">Nome Completo *</label>
                <input
                  {...register('nome')}
                  className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                  placeholder="Seu nome completo"
                />
                {errors.nome && <p className="text-red-400 text-sm mt-1">{errors.nome.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">E-mail *</label>
                <input
                  type="email"
                  {...register('email')}
                  className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                  placeholder="seu@email.com"
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">Telefone *</label>
                <input
                  {...register('telefone')}
                  className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                  placeholder="(11) 99999-9999"
                />
                {errors.telefone && <p className="text-red-400 text-sm mt-1">{errors.telefone.message}</p>}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Informações Profissionais */}
        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold">Informações Profissionais</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-1">Empresa *</label>
                <input
                  {...register('empresa')}
                  className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                  placeholder="Nome da empresa"
                />
                {errors.empresa && <p className="text-red-400 text-sm mt-1">{errors.empresa.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">Cargo *</label>
                <input
                  {...register('cargo')}
                  className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                  placeholder="Seu cargo"
                />
                {errors.cargo && <p className="text-red-400 text-sm mt-1">{errors.cargo.message}</p>}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Preferências */}
        {currentStep === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold">Preferências</h3>
            
            <div className="space-y-4">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  {...register('newsletter')}
                  className="accent-cyan-400"
                />
                <span>Quero receber newsletter com novidades</span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  {...register('termos')}
                  className="accent-cyan-400"
                />
                <span>Aceito os termos de uso e política de privacidade *</span>
              </label>
              {errors.termos && <p className="text-red-400 text-sm">{errors.termos.message}</p>}

              {/* File Upload */}
              <div>
                <label className="block text-sm text-muted mb-2">Anexar Arquivo (opcional)</label>
                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                    dragActive 
                      ? 'border-accent bg-accent/10' 
                      : 'border-white/20 hover:border-white/40'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload size={32} className="mx-auto mb-2 text-muted" />
                  <p className="text-sm text-muted">
                    Arraste um arquivo aqui ou clique para selecionar
                  </p>
                  <input
                    type="file"
                    {...register('arquivo')}
                    className="hidden"
                    onChange={(e) => setValue('arquivo', e.target.files?.[0])}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t border-white/10">
          <Button
            type="button"
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            Anterior
          </Button>
          
          {currentStep < 3 ? (
            <Button
              type="button"
              onClick={nextStep}
              disabled={!isValid}
            >
              Próximo
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Formulário'}
            </Button>
          )}
        </div>
      </motion.form>
    </div>
  )
}

export default FormsPage