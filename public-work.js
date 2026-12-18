// Both public galleries use this list. Source scenes and drafts stay private.
const publicWork = Object.freeze({
 aguaje: 'media/work/aguaje',
 peak: 'media/collection/peak-hero',
 swiss: 'media/work/swiss',
 winter: 'media/work/winter',
 cranberry: 'media/work/cranberry',
 snowlight: 'media/work/snowlight',
 aqua: 'media/aqua/hero',
 solstice: 'media/work/solstice'
})
const isBanner = key => publicWork[key]?.startsWith('media/work/')
