// Utilities
import { omit, propsFactory } from '../../util'
import { VDialogTransition } from '../transitions/dialog-transition';

import { makeVOverlayProps } from '../VOverlay/props'


// Types
import type { Component } from 'vue'


export const makeVMenuProps = propsFactory({
  id: String,
  ...omit(makeVOverlayProps({
    closeDelay: 250,
    closeOnContentClick: true,
    locationStrategy: 'connected' as const,
    openDelay: 300,
    scrim: false,
    scrollStrategy: 'reposition' as const,
    transition: { component: VDialogTransition as Component },
  }), ['absolute']),
}, 'VMenu')
