'use client'

import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

// mesma grade do AlbumGrid - mantém layout consistente
const GRID_CLASSES =
  'grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-0.5 sm:gap-1'

interface SortableGridProps<T extends { id: string }> {
  items: T[]
  onReorder: (next: T[]) => void
  renderItem: (item: T) => React.ReactNode
  className?: string
}

export function SortableGrid<T extends { id: string }>({
  items,
  onReorder,
  renderItem,
  className,
}: SortableGridProps<T>) {
  // Modo reordenar - só relevante no mobile. Desktop arrasta com mouse sempre.
  // No touch, drag e scroll nativo brigam pelo mesmo gesto: só dá pra ter um.
  // Fora do modo, o touch faz scroll/tap normal; dentro, faz drag (touch-none).
  const [reorder, setReorder] = useState(false)

  const mouseSensor = useSensor(MouseSensor, {
    // distance: clique sem arrastar (< 6px) ainda dispara onClick do card
    activationConstraint: { distance: 6 },
  })
  const touchSensor = useSensor(TouchSensor, {
    // Constraint muda por modo, mas a LISTA de sensors fica sempre com 2
    // (regra dos hooks do useSensors). No modo reordenar: drag imediato ao
    // mover 8px - touch-none já bloqueia o scroll, não precisa segurar.
    // Fora do modo: delay enorme nunca ativa → o browser rola livre no touch.
    activationConstraint: reorder
      ? { distance: 8 }
      : { delay: 1_000_000, tolerance: 0 },
  })
  const sensors = useSensors(mouseSensor, touchSensor)

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = items.findIndex((i) => i.id === active.id)
    const newIndex = items.findIndex((i) => i.id === over.id)
    if (oldIndex === -1 || newIndex === -1) return
    onReorder(arrayMove(items, oldIndex, newIndex))
  }

  return (
    // pb-16 no mobile: o botão flutuante não cobre a última linha da grade
    <div className="pb-16 md:pb-0">
      {/* Toggle do modo reordenar - só mobile (desktop arrasta com mouse direto).
          Flutuante acima da bottom nav: no modo reordenar o touch não rola a grade,
          então o botão precisa estar alcançável em qualquer ponto da página. */}
      <button
        onClick={() => setReorder((v) => !v)}
        aria-pressed={reorder}
        className={cn(
          'md:hidden fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40',
          'flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-full border shadow-lg shadow-black/40 transition-colors',
          reorder
            ? 'bg-accent text-white border-accent'
            : 'bg-bg-elevated text-text-primary border-border-subtle',
        )}
      >
        {reorder ? <Check size={16} /> : <GripVertical size={16} />}
        {reorder ? 'Concluir' : 'Reordenar'}
      </button>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
          <div className={cn(GRID_CLASSES, className)}>
            {items.map((item) => (
              <SortableCell key={item.id} id={item.id} reorder={reorder}>
                {renderItem(item)}
              </SortableCell>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}

function SortableCell({
  id,
  reorder,
  children,
}: {
  id: string
  reorder: boolean
  children: React.ReactNode
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : undefined,
    opacity: isDragging ? 0.55 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      // touch-none só no modo reordenar → touch drag confiável.
      // Fora dele, touch-action padrão deixa scroll/tap nativos funcionarem.
      className={cn(
        'cursor-grab active:cursor-grabbing',
        reorder && 'touch-none ring-1 ring-accent/40',
      )}
    >
      {children}
    </div>
  )
}
