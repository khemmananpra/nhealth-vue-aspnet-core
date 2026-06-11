import { Validation } from '@vuelidate/core'

/**
 * Get validation CSS classes for form inputs
 * @param validation - Vuelidate validation object for a specific field
 * @param customClasses - Additional custom classes to apply
 * @returns Array of CSS classes including validation state
 */
export function vClasses(
  validation: Validation | undefined, 
  customClasses: string[] = []
): string[] {
  const classes = [...customClasses]
  
  if (validation?.$invalid) {
    classes.push('p-invalid')
  }
  
  return classes
}

/**
 * Get validation CSS classes from validation object by field name
 * @param v$ - Full Vuelidate validation object
 * @param fieldName - Field name to check validation for
 * @param customClasses - Additional custom classes to apply
 * @returns Array of CSS classes including validation state
 */
export function vField(
  v$: any, 
  fieldName: string, 
  customClasses: string[] = []
): string[] {
  return vClasses(v$[fieldName], customClasses)
}

/**
 * Get validation class object (most common usage)
 * @param v$ - Full Vuelidate validation object
 * @param fieldName - Field name to check validation for
 * @returns Object with 'p-invalid' class conditionally applied
 */
export function vClass(v$: any, fieldName: string): Record<string, boolean> {
  return {
    'p-invalid': v$[fieldName]?.$invalid || false
  }
}

/**
 * Get validation class as string (for components that accept className as string)
 * @param v$ - Full Vuelidate validation object
 * @param fieldName - Field name to check validation for
 * @param additionalClasses - Additional classes to append
 * @returns String with validation classes
 */
export function vString(v$: any, fieldName: string, additionalClasses = ''): string {
  const isInvalid = v$[fieldName]?.$invalid || false
  const classes = [additionalClasses, isInvalid ? 'p-invalid' : ''].filter(Boolean)
  return classes.join(' ')
}

/**
 * Get validation class object with additional classes (for complex components)
 * @param v$ - Full Vuelidate validation object
 * @param fieldName - Field name to check validation for
 * @param additionalClasses - Object with additional classes
 * @returns Object with validation and additional classes
 */
export function vExtra(
  v$: any, 
  fieldName: string, 
  additionalClasses: Record<string, boolean> = {}
): Record<string, boolean> {
  return {
    ...additionalClasses,
    'p-invalid': v$[fieldName]?.$invalid || false
  }
}

/**
 * Generate FormField v-bind object for conditional validation
 * @param condition - Boolean condition to enable validation
 * @param path - Field path for validation
 * @param v$ - Vuelidate validation object
 * @returns Object for v-bind or empty object
 */
export function vBind(condition: boolean, path: string, v$: any): Record<string, any> {
  return condition ? { path, 'vee-validate': v$ } : {}
}

/**
 * Generate multiple FormField v-bind objects (for complex conditions)
 * @param bindings - Array of { condition, path } objects
 * @param v$ - Vuelidate validation object
 * @returns Object for v-bind or empty object
 */
export function vBindMultiple(bindings: Array<{ condition: boolean; path: string }>, v$: any): Record<string, any> {
  const activeBinding = bindings.find(b => b.condition)
  return activeBinding ? { path: activeBinding.path, 'vee-validate': v$ } : {}
}
