
import { useState } from 'react'

function NewRequestForm({
  onSubmit,
  onClose,
  categoryOptions = [],
  submitting = false,
}) {
  const [formData, setFormData] = useState({
    category: '',
    type: '',
    priority: 'medium',
    poNumber: '',
    subject: '',
    description: '',
  })

  const [error, setError] = useState('')

  const selectedCategory = categoryOptions.find(
    (item) => item.value === formData.category
  )

  const typeOptions = selectedCategory?.types || []

  function handleChange(e) {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'category' ? { type: '' } : {}),
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (
      !formData.category ||
      !formData.type ||
      !formData.subject.trim() ||
      !formData.description.trim()
    ) {
      setError('Please fill in all required fields.')
      return
    }

    if (
      formData.poNumber &&
      !/^PO[0-9]{8}$/.test(formData.poNumber)
    ) {
      setError('PO Number must start with PO followed by 8 digits.')
      return
    }

    setError('')
    onSubmit(formData)
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg mt-6">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-800">
          Create New Request
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Fill in the information below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Category *
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              required
            >
              <option value="">Select category</option>

              {categoryOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Type *
            </label>

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              disabled={!formData.category}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm disabled:bg-gray-100"
              required
            >
              <option value="">Select type</option>

              {typeOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Priority *
            </label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">
              PO Number
            </label>

            <input
              type="text"
              name="poNumber"
              value={formData.poNumber}
              onChange={handleChange}
              placeholder="PO12345678"
              pattern="PO[0-9]{8}"
              title="Enter PO followed by exactly 8 digits"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />

            <p className="text-xs text-gray-400 mt-1">
              Format: PO followed by 8 digits.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Subject *
          </label>

          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Enter request subject"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Description *
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your request..."
            rows="5"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm resize-y"
            required
          />
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default NewRequestForm
