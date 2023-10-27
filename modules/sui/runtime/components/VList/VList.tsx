// Components
import { VListChildren } from './VListChildren';

// Composables
import { createList } from './list';
import { makeComponentProps } from '../../composables/component';
import { makeItemsProps } from '../../composables/list-items';
import { makeNestedProps, useNested } from '../../composables/nested/nested';
import { makeTagProps } from '../../composables/tag';
import { makeVariantProps } from '../../composables/variant';

// Utilities
import { computed, ref, shallowRef } from 'vue';
import {
  focusChild,
  genericComponent,
  getPropertyFromItem,
  pick,
  propsFactory,
  useRender,
} from '../../util';

// Types
import type { VListChildrenSlots } from './VListChildren';
import type { ItemProps, ListItem } from '../../composables/list-items';
import type { GenericProps } from '../../util';

export interface InternalListItem<T = any> extends ListItem<T> {
  type?: 'item' | 'subheader' | 'divider';
}

function isPrimitive(value: unknown): value is string | number | boolean {
  return (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  );
}

function transformItem(
  props: ItemProps & { itemType: string },
  item: any
): InternalListItem {
  const type = getPropertyFromItem(item, props.itemType, 'item');
  const title = isPrimitive(item)
    ? item
    : getPropertyFromItem(item, props.itemTitle);
  const value = getPropertyFromItem(item, props.itemValue, undefined);
  const children = getPropertyFromItem(item, props.itemChildren);
  const itemProps =
    props.itemProps === true
      ? pick(item, ['children'])[1]
      : getPropertyFromItem(item, props.itemProps);

  const _props = {
    title,
    value,
    ...itemProps,
  };

  return {
    type,
    title: _props.title,
    value: _props.value,
    props: _props,
    children:
      type === 'item' && children ? transformItems(props, children) : undefined,
    raw: item,
  };
}

function transformItems(
  props: ItemProps & { itemType: string },
  items: (string | object)[]
) {
  const array: InternalListItem[] = [];

  for (const item of items) {
    array.push(transformItem(props, item));
  }

  return array;
}

function useListItems(props: ItemProps & { itemType: string }) {
  const items = computed(() => transformItems(props, props.items));

  return { items };
}

export const makeVListProps = propsFactory(
  {
    disabled: Boolean,

    ...makeNestedProps({
      selectStrategy: 'single-leaf' as const,
      openStrategy: 'list' as const,
    }),
    ...makeComponentProps(),
    itemType: {
      type: String,
      default: 'type',
    },
    ...makeItemsProps(),
    ...makeTagProps(),
    ...makeVariantProps({ variant: 'text' } as const),
  },
  'VList'
);

export const VList = genericComponent<
  new <T>(
    props: {
      items?: T[];
      class?: any;
    },
    slots: VListChildrenSlots<T>
  ) => GenericProps<typeof props, typeof slots>
>()({
  name: 'VList',

  props: makeVListProps(),

  emits: {
    'update:selected': (val: unknown[]) => true,
    'update:opened': (val: unknown[]) => true,
    'click:open': (value: { id: unknown; value: boolean; path: unknown[] }) =>
      true,
    'click:select': (value: { id: unknown; value: boolean; path: unknown[] }) =>
      true,
  },

  setup(props, { slots }) {
    const { items } = useListItems(props);
    const { open, select } = useNested(props);

    createList();

    const isFocused = shallowRef(false);
    const contentRef = ref<HTMLElement>();
    function onFocusin(e: FocusEvent) {
      isFocused.value = true;
    }

    function onFocusout(e: FocusEvent) {
      isFocused.value = false;
    }

    function onFocus(e: FocusEvent) {
      if (
        !isFocused.value &&
        !(
          e.relatedTarget && contentRef.value?.contains(e.relatedTarget as Node)
        )
      )
        focus();
    }

    function onKeydown(e: KeyboardEvent) {
      if (!contentRef.value) return;

      if (e.key === 'ArrowDown') {
        focus('next');
      } else if (e.key === 'ArrowUp') {
        focus('prev');
      } else if (e.key === 'Home') {
        focus('first');
      } else if (e.key === 'End') {
        focus('last');
      } else {
        return;
      }

      e.preventDefault();
    }

    function focus(location?: 'next' | 'prev' | 'first' | 'last') {
      if (contentRef.value) {
        return focusChild(contentRef.value, location);
      }
    }

    useRender(() => {
      return (
        <props.tag
          ref={contentRef}
          class={[
            'v-list',
            {
              'v-list--disabled': props.disabled,
            },
            props.class,
          ]}
          style={[props.style]}
          tabindex={props.disabled || isFocused.value ? -1 : 0}
          role="listbox"
          aria-activedescendant={undefined}
          onFocusin={onFocusin}
          onFocusout={onFocusout}
          onFocus={onFocus}
          onKeydown={onKeydown}
        >
          <VListChildren
            items={items.value}
            returnObject={props.returnObject}
            v-slots={slots}
          />
        </props.tag>
      );
    });

    return {
      open,
      select,
      focus,
    };
  },
});

export type VList = InstanceType<typeof VList>;

export default VList;
