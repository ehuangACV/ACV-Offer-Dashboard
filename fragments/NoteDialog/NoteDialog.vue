<!--
  ═══════════════════════════════════════════════════════════
  METADATA
  name: Note Dialog
  group: 共用组件 (Shared Components)
  order: 28
  description: >
    点 OfferTableRow/OfferCard 上的 Notes 图标弹出的小弹窗——Add/Edit/
    Delete 三态共用同一个弹窗(标题、正文、底部按钮跟着切换,不叠两层),
    一个 offer 只能有一条 note(MVP 范围)。
  path: fragments/NoteDialog/NoteDialog.vue
  source_of_truth: >
    不是来自 Figma,是你同事 Frank 导出的原型文件(本地路径
    `C:\Users\Einphix\Downloads\index (2).html`,一个完整的 Offers 页面
    原型,不只是这一个弹窗)。那份原型里实际上同时存在两套 note 逻辑,
    由一个写死的开关 `window.OFFERS_MVP = true` 控制:
    - `true`(该原型当前的状态,DEV TOOLS 面板里 "Two Notes"/"Full
      Notes" 两个演示态被锁灰,点不动)=一个 offer 只能有一条 note,就是
      这个小弹窗,没有多条 note 的侧边栏列表。
    - `false` = post-MVP 的完整设计,点图标会打开一个右侧滑出的
      `.ns-panel`(列表+编辑两个视图,支持一个 offer 挂多条 note)。

    这次只做 `OFFERS_MVP=true` 对应的这一套(小弹窗,一个 offer 一条
    note),`.ns-panel` 那套多条 note 的侧边栏完全没有做,等以后真的要做
    "多条 note" 才需要回头看那部分代码。
  status: >
    这个组件的视觉/交互抄的是 Frank 原型里的 `#note-dialog`(textarea 750
    字符上限、剩余字数提示、Save 禁用到有文字才能点、编辑已有 note 时
    header 多一个垃圾桶图标、点垃圾桶后整个弹窗原地切换成 "Delete Note?"
    确认态,不叠一层新弹窗),但没有照搬它的 class 命名和基础组件
    (`acv-dialog`/`ds-textfield`/`ss-btn`)——我们项目里这三个东西都不
    存在,也没有 toast 组件,这次按本项目一贯的做法(每个组件自己一套
    class 前缀,参照 RemoveFromListDialog.vue 的结构整个抄过来:同一个
    Teleport + 居中/mobile bottom sheet 切换 + inject
    `mobileDeviceFrameEl` 贴合 Playground 手机模拟框的机制),没有引入
    toast 提示,也没有做 hover 图标预览 note 内容的 tooltip——这两个都是
    这个项目目前完全没有的新基础设施,这次先不做。

    颜色/按钮复用项目里已经核实过的值,不是照抄 Frank 原型的颜色:
    "Save Note"/"Delete" 主按钮用 DealershipFilterDropdown 的
    "Apply Filter" 同一个渐变(`linear-gradient(160deg, #F26522 13.86%,
    #FC4243 86.14%)`),"Cancel" 文字按钮和关闭 × 复用 RemoveFromListDialog
    已经在用的 #0061A5/#212121。红点提醒(有 note 时图标右上角的小红点)
    用的是 Frank 原型里的 #FF5449——这个颜色本项目目前没有独立核实过,是
    直接借用原型的值,不是凭空编的,但也不是 Figma 核实过的 token。

    弹窗宽度定的是 480px(比 RemoveFromListDialog 的 560px 窄一些,因为
    这个弹窗只有一个 textarea,内容比两段文字的 Remove 确认框要简单),
    是我自己的判断,不是量出来的。
  ═══════════════════════════════════════════════════════════
-->
<template>
  <Teleport to="body" :disabled="inline">
    <div
      v-if="modelValue"
      :class="inline ? 'note-dialog-inline-shell' : ['note-dialog-overlay', { 'note-dialog-overlay--mobile': mobile }]"
      :style="inline ? null : mobileOverlayStyle"
      @click.self="handleOverlayClick"
    >
      <div class="note-dialog" :class="{ 'note-dialog--mobile': mobile }" role="dialog" aria-modal="true" :aria-label="title">
        <div v-if="mobile" class="note-dialog__drag-handle" />
        <div class="note-dialog__header">
          <span class="note-dialog__title">{{ title }}</span>
          <div class="note-dialog__header-actions">
            <button
              v-if="isEditing && !confirming"
              type="button"
              class="note-dialog__icon-btn"
              aria-label="Delete note"
              title="Delete note"
              @click="handleTrashClick"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M16 9V19H8V9H16ZM14.5 3H9.5L8.5 4H5V6H19V4H15.5L14.5 3ZM18 7H6V19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7Z" fill="currentColor"/></svg>
            </button>
            <button type="button" class="note-dialog__icon-btn" aria-label="Close" @click="handleClose">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </div>

        <div v-if="confirming" class="note-dialog__body">
          <p class="note-dialog__confirm-text">Are you sure you want to delete this note? This can’t be undone.</p>
        </div>
        <div v-else class="note-dialog__body">
          <label class="note-dialog__field">
            <span class="note-dialog__field-label">Note</span>
            <textarea
              ref="textareaRef"
              v-model="draft"
              class="note-dialog__textarea"
              maxlength="750"
              @input="growTextarea"
            />
          </label>
          <p class="note-dialog__assistive">{{ charsRemaining }} character{{ charsRemaining === 1 ? '' : 's' }} remaining</p>
        </div>

        <div class="note-dialog__footer" :class="{ 'note-dialog__footer--mobile': mobile }">
          <template v-if="confirming">
            <button type="button" class="note-dialog__cancel-btn" @click="confirming = false">Cancel</button>
            <button type="button" class="note-dialog__save-btn" @click="handleDeleteConfirm">Delete</button>
          </template>
          <template v-else>
            <button type="button" class="note-dialog__cancel-btn" @click="handleClose">Cancel</button>
            <button type="button" class="note-dialog__save-btn" :disabled="!canSave" @click="handleSaveClick">Save Note</button>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { inject, ref, computed, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  // 已有的 note 文字,空字符串 = 这个 offer 还没有 note(标题显示 "Add
  // Note",header 不显示垃圾桶图标);非空 = 正在编辑已有 note(标题
  // "Edit Note",显示垃圾桶图标)。
  text: { type: String, default: '' },
  // 2026 Playground 专用,同 RemoveFromListDialog 的 inline,原地渲染不用
  // 黑背板,方便这个组件自己的 Playground 页面能点到 Controls 面板。
  inline: { type: Boolean, default: false },
  mobile: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'close', 'save', 'delete'])

const isEditing = computed(() => !!props.text)
const confirming = ref(false)
const title = computed(() => {
  if (confirming.value) return 'Delete Note?'
  return isEditing.value ? 'Edit Note' : 'Add Note'
})

const draft = ref('')
const charsRemaining = computed(() => 750 - draft.value.length)
const canSave = computed(() => draft.value.trim().length > 0)
const textareaRef = ref(null)
function growTextarea() {
  var el = textareaRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = el.scrollHeight + 'px'
}

// 每次打开(modelValue 变成 true)都用当前 props.text 重置草稿,并且回到
// 非确认态——跟 Frank 原型的 open() 里 `field.value = existing` +
// `setConfirming(false)` 是同一个道理,不然上一次编辑/删除确认的残留
// 状态会带进下一次打开。
watch(() => props.modelValue, (open) => {
  if (open) {
    draft.value = props.text
    confirming.value = false
    nextTick(() => { growTextarea(); textareaRef.value?.focus() })
    nextTick(updateMobileOverlayRect)
  }
})

// 2026 照抄 RemoveFromListDialog.vue 已经验证过的同一套机制,让背板贴合
// Playground Mobile view 模拟框的真实屏幕位置,不是铺满整个真实浏览器
// 视口,细节见该文件 METADATA。
const mobileDeviceFrameEl = inject('mobileDeviceFrameEl', null)
const mobileOverlayRect = ref(null)
function updateMobileOverlayRect() {
  var el = mobileDeviceFrameEl && mobileDeviceFrameEl.value
  if (!props.mobile || props.inline || !el) {
    mobileOverlayRect.value = null
    return
  }
  var r = el.getBoundingClientRect()
  var visTop = Math.max(r.top, 0)
  var visBottom = Math.min(r.bottom, window.innerHeight)
  mobileOverlayRect.value = { top: visTop, left: r.left, width: r.width, height: Math.max(visBottom - visTop, 0) }
}
const mobileOverlayStyle = computed(() => {
  if (mobileOverlayRect.value) {
    var r = mobileOverlayRect.value
    return { position: 'fixed', top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px' }
  }
  return { position: 'fixed', top: '0', left: '0', right: '0', bottom: '0' }
})
onMounted(() => { window.addEventListener('resize', updateMobileOverlayRect) })
onBeforeUnmount(() => { window.removeEventListener('resize', updateMobileOverlayRect) })

function handleClose() {
  emit('update:modelValue', false)
  emit('close')
}
function handleOverlayClick() {
  if (!props.inline) handleClose()
}
function handleTrashClick() {
  confirming.value = true
}
function handleSaveClick() {
  if (!canSave.value) return
  emit('save', draft.value.trim())
  emit('update:modelValue', false)
}
function handleDeleteConfirm() {
  emit('delete')
  emit('update:modelValue', false)
}
</script>

<style scoped>
.note-dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: 40px 16px;
  box-sizing: border-box;
  z-index: 1000;
}

.note-dialog-overlay--mobile {
  align-items: flex-end;
  padding: 0;
}

.note-dialog-inline-shell {
  display: flex;
  justify-content: center;
  padding: 24px 0;
}

.note-dialog {
  display: flex;
  flex-direction: column;
  width: 480px;
  flex-shrink: 0;
  border-radius: 16px;
  background: #FFFFFF;
  box-shadow: 0 11px 15px rgba(132, 132, 132, 0.2), 0 9px 46px rgba(132, 132, 132, 0.12), 0 24px 38px rgba(132, 132, 132, 0.14);
  font-family: 'Roboto', sans-serif;
  box-sizing: border-box;
}

.note-dialog--mobile {
  width: 100%;
  max-width: 100%;
  border-radius: 16px 16px 0 0;
}

.note-dialog__drag-handle {
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background: #DCDFE8;
  margin: 10px auto 0;
  flex-shrink: 0;
}

.note-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 54px;
  padding: 0 16px 0 24px;
  box-sizing: border-box;
}

.note-dialog__title {
  font-size: 20px;
  font-weight: 500;
  line-height: 30px;
  letter-spacing: 0.15px;
  color: #212121;
}

.note-dialog__header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.note-dialog__icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: none;
  color: #212121;
  cursor: pointer;
}

.note-dialog__icon-btn:hover {
  background: rgba(33, 33, 33, 0.08);
}

.note-dialog__body {
  padding: 8px 24px 0;
}

.note-dialog__confirm-text {
  margin: 8px 0 16px;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0.15px;
  color: #545454;
}

.note-dialog__field {
  display: block;
}

.note-dialog__field-label {
  display: block;
  margin-bottom: 4px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.4px;
  color: #0061A5;
}

.note-dialog__textarea {
  display: block;
  width: 100%;
  min-height: 96px;
  max-height: 320px;
  padding: 8px 0 12px;
  border: none;
  border-bottom: 1px solid #DCDFE8;
  background: #FAFBFC;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  line-height: 20px;
  color: #212121;
  resize: none;
  box-sizing: border-box;
  outline: none;
}

.note-dialog__textarea:focus {
  border-bottom: 2px solid #0061A5;
}

.note-dialog__assistive {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 16px;
  color: #757575;
}

.note-dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 24px;
}

.note-dialog__cancel-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  padding: 0 16px;
  border: none;
  background: none;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
  color: #0061A5;
  white-space: nowrap;
  cursor: pointer;
}

.note-dialog__save-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 24px;
  border: none;
  border-radius: 100px;
  background: linear-gradient(160deg, #F26522 13.86%, #FC4243 86.14%);
  color: #FFFFFF;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
  white-space: nowrap;
  cursor: pointer;
}

.note-dialog__save-btn:hover {
  opacity: 0.9;
}

.note-dialog__save-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.note-dialog__footer--mobile {
  flex-direction: column-reverse;
  align-items: stretch;
  gap: 8px;
  padding: 12px 20px 24px;
}
.note-dialog__footer--mobile .note-dialog__cancel-btn {
  width: 100%;
  height: 44px;
}
.note-dialog__footer--mobile .note-dialog__save-btn {
  width: 100%;
  height: 48px;
}
</style>
