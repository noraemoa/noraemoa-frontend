import type { ReactNode } from 'react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import styles from './ActionMenu.module.css'

export interface ActionMenuItem {
  key: string | number
  label: ReactNode
  onSelect: () => void
  disabled?: boolean
  danger?: boolean
}

interface ActionMenuProps {
  // 버튼 요소 하나를 준다.
  trigger: ReactNode
  items: ActionMenuItem[]
  title?: string
  emptyText?: string
}

export default function ActionMenu({
  trigger,
  items,
  title,
  emptyText,
}: ActionMenuProps) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={styles.content}
          side="bottom"
          align="end"
          sideOffset={6}
          collisionPadding={12}
        >
          {title && (
            <DropdownMenu.Label className={styles.label}>
              {title}
            </DropdownMenu.Label>
          )}
          {items.length === 0 && emptyText && (
            <div className={styles.label}>{emptyText}</div>
          )}
          {items.map((item) => (
            <DropdownMenu.Item
              key={item.key}
              disabled={item.disabled}
              onSelect={item.onSelect}
              className={`${styles.item} ${item.danger ? styles.danger : ''}`}
            >
              {item.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
