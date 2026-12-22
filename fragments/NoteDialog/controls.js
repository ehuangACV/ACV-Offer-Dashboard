export default {
  modelValue: {
    type: 'boolean',
    label: 'Open',
    default: true
  },
  text: {
    type: 'text',
    label: 'Existing note text (empty = Add Note)',
    default: ''
  },
  mobile: {
    type: 'boolean',
    label: 'Mobile variant (bottom sheet)',
    default: false
  }
}
