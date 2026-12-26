export interface AddToyProps {
  readonly onAdded: () => void;
  readonly onRemoved: () => void;
  readonly onClose: () => void;
}

/** "Add your own". Only the browser can cut toys out so far, so the iPhone app has none. */
export function AddToy(_: AddToyProps): React.ReactNode {
  return null;
}
