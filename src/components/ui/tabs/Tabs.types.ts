export interface contentOfTab {
  label: string
  icon: string
}

export interface TabGroup {
  id: string
  label: string
  contentOfTab: contentOfTab[]
}
