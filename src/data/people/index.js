// One file per person. This list sets the display order everywhere (CORE Network
// grid, CORE Labs, /tuc), except that members marked `external: true` are moved to
// the end of their role group by team.js, so externals always come last.
//
// To add a person: create <slug>.js next to this file and add it below, in the
// group where they belong.

import bartelt from './bartelt.js'
import sacarea from './sacarea.js'
import benta from './benta.js'
import ludtke from './ludtke.js'
import kaiKunze from './kai-kunze.js'
import marton from './marton.js'
import kolthoff from './kolthoff.js'
import wulff from './wulff.js'
import brinkmann from './brinkmann.js'
import szilagyi from './szilagyi.js'
import nedungadi from './nedungadi.js'
import knab from './knab.js'
import grams from './grams.js'
import zenkner from './zenkner.js'
import sesterhenn from './sesterhenn.js'
import birsan from './birsan.js'
import homa from './homa.js'
import herre from './herre.js'
import paulKoenig from './paul-koenig.js'
import dominikSchulz from './dominik-schulz.js'
import prathamRathod from './pratham-rathod.js'
import sariAbdan from './sari-abdan.js'
import shidanChen from './shidan-chen.js'
import xinyiGao from './xinyi-gao.js'
import kroeller from './kroeller.js'
import ottow from './ottow.js'

export const people = [
  // Professors
  bartelt,
  sacarea,
  // Lecturers / Assistant Professors
  benta,
  ludtke,
  kaiKunze,
  // Postdocs
  marton,
  kolthoff,
  wulff,
  // PhD Students / Researchers (also CORE Labs Leads)
  brinkmann,
  szilagyi,
  nedungadi,
  knab,
  grams,
  // Additional Postdocs
  zenkner,
  sesterhenn,
  birsan,
  homa,
  herre,
  paulKoenig,
  dominikSchulz,
  // Student research assistants (HiWi)
  prathamRathod,
  sariAbdan,
  shidanChen,
  xinyiGao,
  // Support staff
  kroeller,
  ottow,
]
