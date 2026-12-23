type PlainObject = Record<string, unknown>

export interface DeepMergeOptions {
  shouldConcatArray?: (key: string) => boolean
}

const isPlainObject = (value: unknown): value is PlainObject => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

export class DeepMerge {
  static merge<T extends object>(
    base: T,
    override?: object,
    options: DeepMergeOptions = {},
  ): T {
    if (!override) {
      return base
    }
    return DeepMerge.mergeValues(base, override, '', options) as T
  }

  private static mergeValues(
    base: unknown,
    override: unknown,
    key: string,
    options: DeepMergeOptions,
  ): unknown {
    if (override === undefined) {
      return base
    }

    if (isPlainObject(base) && isPlainObject(override)) {
      const result: PlainObject = { ...base }
      for (const [nestedKey, nestedValue] of Object.entries(override)) {
        result[nestedKey] = DeepMerge.mergeValues(
          base[nestedKey],
          nestedValue,
          nestedKey,
          options,
        )
      }
      return result
    }

    if (Array.isArray(base) && Array.isArray(override)) {
      return options.shouldConcatArray?.(key)
        ? [...new Set([...base, ...override])]
        : override
    }

    return override
  }
}
