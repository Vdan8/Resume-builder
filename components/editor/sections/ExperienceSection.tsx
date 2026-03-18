'use client'

import { useResumeStore } from '@/lib/resume-store'
import SectionCard from '@/components/ui/SectionCard'
import BulletInput from '@/components/ui/BulletInput'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { rewriteBullet } from '@/lib/ai-assist'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ExperienceItem } from '@/types/resume'

interface ExperienceSectionProps {
  isPro: boolean
  onUpgradeClick: () => void
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150"
      />
    </div>
  )
}

function SortableExperienceItem({
  exp,
  isPro,
  onUpgradeClick,
}: {
  exp: ExperienceItem
  isPro: boolean
  onUpgradeClick: () => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: exp.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const { updateExperience, removeExperience, addBullet, updateBullet, removeBullet, reorderBullets } = useResumeStore()

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleBulletDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = exp.bullets.findIndex((_, i) => `bullet-${exp.id}-${i}` === active.id)
    const newIndex = exp.bullets.findIndex((_, i) => `bullet-${exp.id}-${i}` === over.id)
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderBullets(exp.id, arrayMove(exp.bullets, oldIndex, newIndex))
    }
  }

  return (
    <div ref={setNodeRef} style={style} className="border border-[#E4E2DC] rounded-lg p-4 mb-3 bg-white">
      <div className="flex items-start justify-between mb-3">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="mt-0.5 text-[#D4D2CC] hover:text-[#9B9890] cursor-grab active:cursor-grabbing"
        >
          <GripVertical size={16} />
        </button>
        <div className="flex-1 mx-2">
          <div className="text-[12px] font-medium text-[#1C1B18]">
            {exp.role || 'New Position'}{exp.company ? ` at ${exp.company}` : ''}
          </div>
        </div>
        <button
          type="button"
          onClick={() => removeExperience(exp.id)}
          className="text-[#9B9890] hover:text-[#DC2626] transition-colors p-1"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-3">
        <Field label="Company" value={exp.company} onChange={(v) => updateExperience(exp.id, 'company', v)} placeholder="Stripe" />
        <Field label="Role / Title" value={exp.role} onChange={(v) => updateExperience(exp.id, 'role', v)} placeholder="Senior Engineer" />
        <Field label="Location" value={exp.location} onChange={(v) => updateExperience(exp.id, 'location', v)} placeholder="San Francisco, CA" />
        <div>
          <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">Current Role</label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={exp.current}
              onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
              className="w-3.5 h-3.5 accent-[#1C1B18]"
            />
            <span className="text-[12px] text-[#6B6960]">I currently work here</span>
          </label>
        </div>
        <Field label="Start Date" value={exp.startDate} onChange={(v) => updateExperience(exp.id, 'startDate', v)} type="month" />
        {!exp.current && (
          <Field label="End Date" value={exp.endDate} onChange={(v) => updateExperience(exp.id, 'endDate', v)} type="month" />
        )}
      </div>

      <div className="mt-4">
        <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-2">Achievements</label>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleBulletDragEnd}>
          <SortableContext
            items={exp.bullets.map((_, i) => `bullet-${exp.id}-${i}`)}
            strategy={verticalListSortingStrategy}
          >
            {exp.bullets.map((bullet, i) => (
              <BulletInput
                key={`bullet-${exp.id}-${i}`}
                id={`bullet-${exp.id}-${i}`}
                value={bullet}
                onChange={(v) => updateBullet(exp.id, i, v)}
                onRemove={() => removeBullet(exp.id, i)}
                isPro={isPro}
                onUpgradeClick={onUpgradeClick}
                onAIRewrite={async () => {
                  const result = await rewriteBullet(bullet, exp.role, exp.company)
                  updateBullet(exp.id, i, result)
                }}
              />
            ))}
          </SortableContext>
        </DndContext>
        <button
          type="button"
          onClick={() => addBullet(exp.id)}
          className="mt-2 flex items-center gap-1 text-[11px] text-[#9B9890] hover:text-[#1C1B18] transition-colors"
        >
          <Plus size={12} /> Add bullet
        </button>
      </div>
    </div>
  )
}

export default function ExperienceSection({ isPro, onUpgradeClick }: ExperienceSectionProps) {
  const { resume, addExperience, reorderExperience } = useResumeStore()
  const { experience } = resume

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = experience.findIndex((e) => e.id === active.id)
    const newIndex = experience.findIndex((e) => e.id === over.id)
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderExperience(arrayMove(experience, oldIndex, newIndex))
    }
  }

  return (
    <SectionCard
      title="Work Experience"
      action={
        <button
          type="button"
          onClick={addExperience}
          className="flex items-center gap-1 text-[11px] text-[#6B6960] hover:text-[#1C1B18] px-2 py-1 rounded hover:bg-[#F5F4F0] transition-all"
        >
          <Plus size={13} /> Add
        </button>
      }
    >
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={experience.map((e) => e.id)} strategy={verticalListSortingStrategy}>
          {experience.map((exp) => (
            <SortableExperienceItem key={exp.id} exp={exp} isPro={isPro} onUpgradeClick={onUpgradeClick} />
          ))}
        </SortableContext>
      </DndContext>
      {experience.length === 0 && (
        <button
          type="button"
          onClick={addExperience}
          className="w-full py-6 border border-dashed border-[#E4E2DC] rounded-lg text-[12px] text-[#9B9890] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-all flex items-center justify-center gap-2"
        >
          <Plus size={14} /> Add work experience
        </button>
      )}
    </SectionCard>
  )
}
