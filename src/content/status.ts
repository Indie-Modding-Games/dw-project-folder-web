import type { TextKey } from '../i18n/types'
import type { IconName } from '../ui/icons'

/** Real state of anything the page talks about; the page never shows an item without one. */
export type Status = 'available' | 'building' | 'design'

export const statuses: Record<Status, { icon: IconName; labelKey: TextKey; meaningKey: TextKey }> = {
  available: { icon: 'check', labelKey: 'status.available', meaningKey: 'status.availableMeaning' },
  building: { icon: 'tools', labelKey: 'status.building', meaningKey: 'status.buildingMeaning' },
  design: { icon: 'pencil', labelKey: 'status.design', meaningKey: 'status.designMeaning' },
}
