// Both public galleries use this list. Add only finished portfolio pieces.
// Private previews, drafts and social post studies stay outside the public tree.
const publicWork = Object.freeze({
 aguaje: 'media/work/aguaje',
 winter: 'media/work/winter',
 peak: 'media/collection/peak-hero',
 mikulas: 'media/collection/mikulas'
})
const isBanner = key => publicWork[key]?.startsWith('media/work/')
