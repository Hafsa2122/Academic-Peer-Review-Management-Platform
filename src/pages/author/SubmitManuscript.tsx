import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Input, Textarea, Badge } from '../../components/ui/UIComponents';
import { Upload, FileUp, Users, FileText, Check, X, File, CheckCircle, AlertCircle, UploadCloud, Plus } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const steps = [
  { id: 1, name: 'Upload Files', icon: <FileUp size={20} /> },
  { id: 2, name: 'Manuscript Details', icon: <FileText size={20} /> },
  { id: 3, name: 'Co-authors', icon: <Users size={20} /> },
  { id: 4, name: 'Cover Letter', icon: <FileText size={20} /> },
  { id: 5, name: 'Review & Submit', icon: <Check size={20} /> },
];

function Step1Upload({ files, setFiles }: { files: File[]; setFiles: (f: File[]) => void }) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles([...files, ...acceptedFiles]);
  }, [files, setFiles]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'application/pdf': ['.pdf'], 'application/msword': ['.doc', '.docx'] } });

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Upload your manuscript files</h3>
        <p className="text-slate-500">Drag and drop your manuscript, figures, and supplementary materials.</p>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all hover:scale-[1.01] ${
          isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
        }`}
      >
        <input {...getInputProps()} />
        <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center mb-6">
          <UploadCloud size={36} className="text-indigo-600" />
        </div>
        <p className="text-lg font-semibold text-slate-900 mb-2">
          {isDragActive ? 'Drop files here...' : 'Drag & drop files here'}
        </p>
        <p className="text-slate-500 text-sm mb-4">or click to browse (PDF, DOC, DOCX up to 50MB each)</p>
        <Button variant="outline" size="sm">Browse Files</Button>
      </div>

      {files.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-700">Uploaded Files ({files.length})</h4>
          {files.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <File size={20} className="text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-900 truncate">{f.name}</div>
                <div className="text-sm text-slate-500">{(f.size / 1024 / 1024).toFixed(2)} MB</div>
              </div>
              <CheckCircle size={20} className="text-green-500" />
              <button onClick={() => setFiles(files.filter((_, idx) => idx !== i))} className="p-2 hover:bg-red-50 rounded-lg text-red-400">
                <X size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function Step2Details() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Manuscript Details</h3>
        <p className="text-slate-500">Provide the title, abstract, and keywords for your submission.</p>
      </div>
      <div className="grid gap-5">
        <Input label="Manuscript Title" placeholder="Enter the full title of your manuscript" />
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-2">Abstract</label>
          <textarea
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 h-36 resize-none"
            placeholder="Enter your abstract (250-300 words recommended)"
          />
          <div className="flex justify-between mt-1 text-xs text-slate-400">
            <span>Min 250 words</span><span>0 / 5000 characters</span>
          </div>
        </div>
        <Input label="Keywords" placeholder="machine learning, protein folding, deep learning (comma separated)" />
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Journal</label>
            <select className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400">
              <option>Select target journal</option>
              <option>Journal of Computational Biology</option>
              <option>Nature Quantum Information</option>
              <option>Environmental Research Letters</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Article Type</label>
            <select className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400">
              <option>Research Article</option>
              <option>Review Article</option>
              <option>Short Communication</option>
              <option>Case Study</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step3CoAuthors() {
  const [authors] = useState([{ name: 'Nurain Designs', email: 'nurain@research.edu', affiliation: 'Nurain Research Institute', corresponding: true }]);
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Co-authors</h3>
        <p className="text-slate-500">Add all contributing authors. The corresponding author will receive all communications.</p>
      </div>
      <div className="space-y-4">
        {authors.map((a, i) => (
          <Card key={i} hover={false} className="!p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
                  {a.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{a.name}</div>
                  <div className="text-sm text-slate-500">{a.email}</div>
                  <div className="text-sm text-slate-500">{a.affiliation}</div>
                </div>
              </div>
              {a.corresponding ? <Badge variant="indigo">Corresponding</Badge> : null}
            </div>
          </Card>
        ))}
      </div>
      <Button variant="outline"><Plus size={16} /> Add Co-author</Button>
    </div>
  );
}

function Step4CoverLetter() {
  const [saved] = useState(false);
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Cover Letter</h3>
        <p className="text-slate-500">Write a cover letter to the editor explaining the significance of your work.</p>
      </div>
      <Textarea
        label="Letter to Editor"
        rows={10}
        placeholder="Dear Editor, We are pleased to submit our manuscript entitled..."
      />
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <div className={`w-2 h-2 rounded-full ${saved ? 'bg-green-500' : 'bg-amber-500'}`} />
        <span>{saved ? 'Auto-saved' : 'Auto-saving...'}</span>
      </div>
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex gap-3">
        <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">Your cover letter should explain why your paper is suitable for this journal and how it advances the field.</p>
      </div>
    </div>
  );
}

function Step5Review() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Review & Submit</h3>
        <p className="text-slate-500">Please review all information before final submission.</p>
      </div>
      <div className="grid gap-4">
        {[
          { label: 'Files', value: '3 files uploaded (manuscript.pdf, figures.pdf, supplement.pdf)', icon: <File size={18} /> },
          { label: 'Title', value: 'Machine Learning Approaches to Protein Folding Dynamics', icon: <FileText size={18} /> },
          { label: 'Journal', value: 'Journal of Computational Biology', icon: <Check size={18} /> },
          { label: 'Authors', value: 'Dr. Sarah Chen, Prof. Michael Roberts, Dr. Lisa Park', icon: <Users size={18} /> },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm">{item.icon}</div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{item.label}</div>
              <div className="text-slate-900 font-medium">{item.value}</div>
            </div>
            <Check size={18} className="text-green-500" />
          </div>
        ))}
      </div>
      <div className="p-5 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl border border-indigo-100">
        <div className="flex items-center gap-3 mb-3">
          <CheckCircle size={20} className="text-green-600" />
          <span className="font-semibold text-slate-900">Ready to Submit</span>
        </div>
        <p className="text-sm text-slate-600">By clicking submit, you confirm that this manuscript is original, not under review elsewhere, and all authors have approved submission.</p>
      </div>
    </div>
  );
}

export default function SubmitManuscript() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <DashboardLayout role="author">
        <div className="flex items-center justify-center min-h-[60vh]">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/25">
              <Check size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">Submission Successful!</h2>
            <p className="text-slate-500 mb-6">Your manuscript has been submitted. Manuscript ID: <strong className="text-indigo-600">MS-2024-007</strong></p>
            <div className="flex gap-3 justify-center">
              <Button onClick={() => navigate('/author/dashboard')}>Go to Dashboard</Button>
              <Button variant="outline" onClick={() => navigate('/author/history')}>View Submission</Button>
            </div>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1Upload files={files} setFiles={setFiles} />;
      case 2: return <Step2Details />;
      case 3: return <Step3CoAuthors />;
      case 4: return <Step4CoverLetter />;
      case 5: return <Step5Review />;
      default: return null;
    }
  };

  return (
    <DashboardLayout role="author">
      <div className="max-w-4xl mx-auto">
        {/* Progress steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-1 bg-slate-100">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            {steps.map(step => (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                <motion.div
                  animate={{
                    scale: currentStep === step.id ? 1.1 : 1,
                    backgroundColor: currentStep >= step.id ? '#4F46E5' : '#F1F5F9',
                    color: currentStep >= step.id ? '#ffffff' : '#94A3B8',
                  }}
                  className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm shadow-lg"
                >
                  {currentStep > step.id ? <Check size={18} /> : step.id}
                </motion.div>
                <span className={`text-xs mt-2 font-medium hidden sm:block ${currentStep >= step.id ? 'text-slate-900' : 'text-slate-400'}`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Card>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </Card>

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          {currentStep === steps.length ? (
            <Button glow onClick={() => setSubmitted(true)}>
              Submit Manuscript <Upload size={16} />
            </Button>
          ) : (
            <Button onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}>
              Continue
            </Button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
