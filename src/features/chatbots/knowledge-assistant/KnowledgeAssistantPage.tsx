import { ArrowLeft, FileText, ImageIcon, Upload } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/features/auth/AuthContext'
import WebsiteChatSetup from './WebsiteChatSetup'

const SUPPORTED_FILE_PATTERN = /\.(pdf|doc|docx)$/i

function isSupportedFile(file: File) {
  return file.type.startsWith('image/') || SUPPORTED_FILE_PATTERN.test(file.name)
}

export default function KnowledgeAssistantPage() {
  const { user } = useAuth()
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [statusMessage, setStatusMessage] = useState('')

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    const unsupportedFiles = files.filter((file) => !isSupportedFile(file))

    if (unsupportedFiles.length > 0) {
      setSelectedFiles([])
      setStatusMessage(
        'Please select only image, PDF, DOC, or DOCX files.',
      )
      event.target.value = ''
      return
    }

    setSelectedFiles(files)
    setStatusMessage(
      files.length > 0
        ? `${files.length} file${files.length === 1 ? '' : 's'} selected.`
        : '',
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (selectedFiles.length === 0) {
      setStatusMessage('Select at least one file to continue.')
      return
    }

    setStatusMessage(
      `${selectedFiles.length} file${selectedFiles.length === 1 ? '' : 's'} selected. The FastAPI upload endpoint is not connected yet, so no files were uploaded.`,
    )
  }

  return (
    <div className="space-y-6">
      <Link to="/dashboard" className="flex items-center gap-2 text-sm text-indigo-600">
        <ArrowLeft size={16} />
        Back to dashboard
      </Link>
      <h1 className="text-3xl font-bold">Knowledge Assistant</h1>
      {user && <WebsiteChatSetup key={user.tenantId} business={user.businessName} tenantId={user.tenantId} />}
      <Card className="gap-3 p-6">
        <h2 className="text-xl font-semibold">Source documents</h2>
        <p className="text-slate-600">
          File selection is a preview. Documents are not uploaded or used for website chat yet.
        </p>

        <form className="mt-3 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label htmlFor="knowledge-files" className="text-sm font-medium">
              Source files
            </label>
            <Input
              id="knowledge-files"
              name="knowledge-files"
              type="file"
              accept="image/*,.pdf,.doc,.docx"
              multiple
              onChange={handleFileChange}
              aria-describedby="file-help"
            />
            <p id="file-help" className="text-xs text-slate-500">
              Supported formats: images, PDF, DOC, and DOCX.
            </p>
          </div>

          {selectedFiles.length > 0 && (
            <ul className="space-y-2 rounded-lg border border-slate-200 p-3">
              {selectedFiles.map((file) => (
                <li
                  key={`${file.name}-${file.lastModified}`}
                  className="flex items-center gap-2 text-sm text-slate-600"
                >
                  {file.type.startsWith('image/') ? (
                    <ImageIcon size={16} />
                  ) : (
                    <FileText size={16} />
                  )}
                  <span className="min-w-0 flex-1 truncate">{file.name}</span>
                  <span className="text-xs text-slate-400">
                    {(file.size / 1024).toFixed(1)} KB
                  </span>
                </li>
              ))}
            </ul>
          )}

          <Button type="submit" className="bg-indigo-600 text-white hover:bg-indigo-700">
            <Upload size={16} />
            Upload files
          </Button>

          {statusMessage && (
            <p
              role="status"
              aria-live="polite"
              className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-700"
            >
              {statusMessage}
            </p>
          )}
        </form>
      </Card>
    </div>
  )
}
