'use client'

import { useResumeStore } from '@/lib/resume-store'
import SectionCard from '@/components/ui/SectionCard'
import { Plus, Trash2, GripVertical } from 'lucide-react'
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
import { EducationItem } from '@/types/resume'

function Field({ label, value, onChange, placeholder, type = 'text' }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150" />
    </div>
  )
}

function SortableEduItem({ edu }: { edu: EducationItem }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: edu.id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }
  const { updateEducation, removeEducation } = useResumeStore()

  return (
    <div ref={setNodeRef} style={style} className="border border-[#E4E2DC] rounded-lg p-4 mb-3 bg-white">
      <div className="flex items-start justify-between mb-3">
        <button type="button" {...attributes} {...listeners} className="mt-0.5 text-[#D4D2CC] hover:text-[#9B9890] cursor-grab active:cursor-grabbing">
          <GripVertical size={16} />
        </button>
        <div className="flex-1 mx-2">
          <div className="text-[12px] font-medium text-[#1C1B18]">{edu.institution || 'New Education'}</div>
        </div>
        <button type="button" onClick={() => removeEducation(edu.id)} className="text-[#9B9890] hover:text-[#DC2626] transition-colors p-1">
          <Trash2 size={13} />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-3">
        <Field label="Institution" value={edu.institution} onChange={(v) => updateEducation(edu.id, 'institution', v)} placeholder="UC Berkeley" />
        <Field label="Degree" value={edu.degree} onChange={(v) => updateEducation(edu.id, 'degree', v)} placeholder="Bachelor of Science" />
        <Field label="Field of Study" value={edu.field} onChange={(v) => updateEducation(edu.id, 'field', v)} placeholder="Computer Science" />
        <Field label="Location" value={edu.location} onChange={(v) => updateEducation(edu.id, 'location', v)} placeholder="Berkeley, CA" />
        <Field label="Start Date" value={edu.startDate} onChange={(v) => updateEducation(edu.id, 'startDate', v)} type="month" />
        <Field label="End Date" value={edu.endDate} onChange={(v) => updateEducation(edu.id, 'endDate', v)} type="month" />
        <div className="col-span-2">
          <Field label="Grade / GPA" value={edu.grade} onChange={(v) => updateEducation(edu.id, 'grade', v)} placeholder="3.8 GPA" />
        </div>
      </div>
    </div>
  )
}

export default function EducationSection() {
  const { resume, addEducation, reorderEducation } = useResumeStore()
  const { education } = resume

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIdx = education.findIndex((e) => e.id === active.id)
    const newIdx = education.findIndex((e) => e.id === over.id)
    if (oldIdx !== -1 && newIdx !== -1) reorderEducation(arrayMove(education, oldIdx, newIdx))
  }

  return (
    <SectionCard title="Education" action={
      <button type="button" onClick={addEducation} className="flex items-center gap-1 text-[11px] text-[#6B6960] hover:text-[#1C1B18] px-2 py-1 rounded hover:bg-[#F5F4F0] transition-all">
        <Plus size={13} /> Add
      </button>
    }>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={education.map((e) => e.id)} strategy={verticalListSortingStrategy}>
          {education.map((edu) => <SortableEduItem key={edu.id} edu={edu} />)}
        </SortableContext>
      </DndContext>
      {education.length === 0 && (
        <button type="button" onClick={addEducation} className="w-full py-6 border border-dashed border-[#E4E2DC] rounded-lg text-[12px] text-[#9B9890] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-all flex items-center justify-center gap-2">
          <Plus size={14} /> Add education
        </button>
      )}
    </SectionCard>
  )
}
