// Components
import VIcon from '../VIcon/VIcon.vue';

// Composables
import { useList } from './list';
import { makeComponentProps } from '../../composables/component';
import { useNestedItem } from '../../composables/nested/nested';
import { makeRouterProps, useLink } from '../../composables/router';
import { makeTagProps } from '../../composables/tag';
import { makeVariantProps, useVariant } from '../../composables/variant';

// Directives
import { Ripple } from '../../directives/ripple';

// Utilities
import { computed, watch } from 'vue';
import {
  EventProp,
  genericComponent,
  propsFactory,
  useRender,
} from '../../util';

// Types
import type { PropType } from 'vue';
import type { RippleDirectiveBinding } from '../../directives/ripple';

type ListItemSlot = {
  isActive: boolean;
  isSelected: boolean;
  isIndeterminate: boolean;
  select: (value: boolean) => void;
};

export type ListItemTitleSlot = {
  title?: string | number | boolean;
};

export type ListItemSubtitleSlot = {
  subtitle?: string | number | boolean;
};

export type VListItemSlots = {
  prepend: ListItemSlot;
  append: ListItemSlot;
  default: ListItemSlot;
  title: ListItemTitleSlot;
  subtitle: ListItemSubtitleSlot;
};

export const makeVListItemProps = propsFactory(
  {
    active: {
      type: Boolean,
      default: undefined,
    },
    appendIcon: String,
    disabled: Boolean,
    link: {
      type: Boolean,
      default: undefined,
    },
    prependIcon: String,
    ripple: {
      type: [Boolean, Object] as PropType<RippleDirectiveBinding['value']>,
      default: true,
    },
    subtitle: [String, Number, Boolean],
    title: [String, Number, Boolean],
    value: null,

    onClick: EventProp<[MouseEvent]>(),
    onClickOnce: EventProp<[MouseEvent]>(),

    ...makeComponentProps(),
    ...makeRouterProps(),
    ...makeTagProps(),
    ...makeVariantProps({ variant: 'text' } as const),
  },
  'VListItem'
);

export const VListItem = genericComponent<VListItemSlots>()({
  name: 'VListItem',

  directives: { Ripple },

  props: makeVListItemProps(),

  emits: {
    click: (e: MouseEvent | KeyboardEvent) => true,
  },

  setup(props, { attrs, slots, emit }) {
    const link = useLink(props, attrs);
    const id = computed(() =>
      props.value === undefined ? link.href.value : props.value
    );
    const {
      select,
      isSelected,
      isIndeterminate,
      isGroupActivator,
      root,
      parent,
      openOnSelect,
    } = useNestedItem(id, false);
    const list = useList();
    const isActive = computed(
      () =>
        props.active !== false &&
        (props.active || link.isActive?.value || isSelected.value)
    );
    const isLink = computed(() => props.link !== false && link.isLink.value);
    const isClickable = computed(
      () =>
        !props.disabled &&
        props.link !== false &&
        (props.link ||
          link.isClickable.value ||
          (props.value != null && !!list))
    );

    const variantProps = computed(() => ({
      variant: props.variant,
    }));

    watch(
      () => link.isActive?.value,
      (val) => {
        if (val && parent.value != null) {
          root.open(parent.value, true);
        }

        if (val) {
          openOnSelect(val);
        }
      },
      { immediate: true }
    );

    const { variantClasses } = useVariant(variantProps);

    const slotProps = computed(
      () =>
        ({
          isActive: isActive.value,
          select,
          isSelected: isSelected.value,
          isIndeterminate: isIndeterminate.value,
        } satisfies ListItemSlot)
    );

    function onClick(e: MouseEvent) {
      emit('click', e);

      if (isGroupActivator || !isClickable.value) return;

      link.navigate?.(e);
      props.value != null && select(!isSelected.value, e);
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClick(e as any as MouseEvent);
      }
    }

    useRender(() => {
      const Tag = isLink.value ? 'a' : props.tag;
      const hasTitle = slots.title || props.title;
      const hasSubtitle = slots.subtitle || props.subtitle;
      const hasAppendMedia = !!props.appendIcon;
      const hasAppend = !!(hasAppendMedia || slots.append);
      const hasPrependMedia = !!props.prependIcon;
      const hasPrepend = !!(hasPrependMedia || slots.prepend);

      list?.updateHasPrepend(hasPrepend);

      return (
        <Tag
          class={[
            'v-list-item',
            {
              'v-list-item--active': isActive.value,
              'v-list-item--disabled': props.disabled,
              'v-list-item--link': isClickable.value,
              'v-list-item--prepend': !hasPrepend && list?.hasPrepend.value,
              [`${props.activeClass}`]: props.activeClass && isActive.value,
            },
            variantClasses.value,
            props.class,
          ]}
          style={[props.style]}
          href={link.href.value}
          tabindex={isClickable.value ? (list ? -2 : 0) : undefined}
          onClick={onClick}
          onKeydown={isClickable.value && !isLink.value && onKeyDown}
          v-ripple={isClickable.value && props.ripple}
        >
          {hasPrepend && (
            <div
              key="prepend"
              class="v-list-item__prepend"
            >
              {!slots.prepend ? (
                <>
                  {props.prependIcon && (
                    <VIcon
                      key="prepend-icon"
                      size={null}
                      name={props.prependIcon}
                    />
                  )}
                </>
              ) : (
                slots.prepend?.(slotProps.value)
              )}
            </div>
          )}

          <div
            class="v-list-item__content"
            data-no-activator=""
          >
            {hasTitle && (
              <div
                class={'v-list-item-title'}
                key="title"
              >
                {slots.title?.({ title: props.title }) ?? props.title}
              </div>
            )}

            {hasSubtitle && (
              <div
                class={'v-list-item-subtitle'}
                key="subtitle"
              >
                {slots.subtitle?.({ subtitle: props.subtitle }) ??
                  props.subtitle}
              </div>
            )}

            {slots.default?.(slotProps.value)}
          </div>

          {hasAppend && (
            <div
              key="append"
              class="v-list-item__append"
            >
              {!slots.append ? (
                <>
                  {props.appendIcon && (
                    <VIcon
                      key="append-icon"
                      size={null}
                      name={props.appendIcon}
                    />
                  )}
                </>
              ) : (
                slots.append?.(slotProps.value)
              )}
            </div>
          )}
        </Tag>
      );
    });

    return {};
  },
});

export type VListItem = InstanceType<typeof VListItem>;

export default VListItem;
