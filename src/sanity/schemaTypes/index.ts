import {type SchemaTypeDefinition} from 'sanity'

import {authorType} from './authorType'
import {blockContentType} from './blockContentType'
import {caseStudyType} from './caseStudyType'
import {postType} from './postType'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [postType, authorType, caseStudyType, blockContentType],
}
