import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Upload, FileText, CheckCircle, AlertCircle, Trash2, Eye } from 'lucide-react';

interface UploadedDocument {
  id: string;
  title: string;
  status: 'processing' | 'completed' | 'error';
  progress: number;
  size: string;
  pages: number;
  elements_extracted: number;
  chunks_created: number;
  uploaded_at: string;
}

const UploadInterface = () => {
  const { toast } = useToast();
  const [dragActive, setDragActive] = useState(false);
  const [documents, setDocuments] = useState<UploadedDocument[]>([
    {
      id: 'doc_123',
      title: 'Service Agreement - TechCorp.pdf',
      status: 'completed',
      progress: 100,
      size: '2.4 MB',
      pages: 24,
      elements_extracted: 156,
      chunks_created: 89,
      uploaded_at: '2024-01-15 14:30'
    },
    {
      id: 'doc_124',
      title: 'Employment Contract - Jane Smith.pdf',
      status: 'processing',
      progress: 65,
      size: '1.8 MB',
      pages: 12,
      elements_extracted: 78,
      chunks_created: 45,
      uploaded_at: '2024-01-15 15:45'
    }
  ]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);

  const handleFiles = (files: File[]) => {
    // Validate files
    const validFiles = files.filter(file => {
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 50 * 1024 * 1024; // 50MB
      
      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: `${file.name} is not a supported file type. Please upload PDF or DOCX files.`,
          variant: "destructive",
        });
        return false;
      }
      
      if (file.size > maxSize) {
        toast({
          title: "File too large",
          description: `${file.name} exceeds the 50MB limit.`,
          variant: "destructive",
        });
        return false;
      }
      
      return true;
    });

    if (validFiles.length === 0) return;

    toast({
      title: "Upload started",
      description: `Processing ${validFiles.length} file(s)...`,
    });

    validFiles.forEach(file => {
      const newDoc: UploadedDocument = {
        id: `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        title: file.name,
        status: 'processing',
        progress: 0,
        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
        pages: 0,
        elements_extracted: 0,
        chunks_created: 0,
        uploaded_at: new Date().toLocaleString()
      };
      
      setDocuments(prev => [newDoc, ...prev]);
      
      // Simulate processing
      simulateProcessing(newDoc.id);
    });
  };

  const simulateProcessing = (docId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setDocuments(prev => prev.map(doc => 
          doc.id === docId 
            ? { 
                ...doc, 
                status: 'completed', 
                progress: 100,
                pages: Math.floor(Math.random() * 30) + 5,
                elements_extracted: Math.floor(Math.random() * 200) + 50,
                chunks_created: Math.floor(Math.random() * 100) + 30
              }
            : doc
        ));
        
        // Show success notification
        const doc = documents.find(d => d.id === docId);
        if (doc) {
          toast({
            title: "Document processed successfully",
            description: `${doc.title} is ready for analysis.`,
          });
        }
      } else {
        setDocuments(prev => prev.map(doc => 
          doc.id === docId ? { ...doc, progress } : doc
        ));
      }
    }, 300);
  };

  const getStatusIcon = (status: UploadedDocument['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      default:
        return <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />;
    }
  };

  const getStatusBadge = (status: UploadedDocument['status']) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-success text-success-foreground">Ready</Badge>;
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="secondary">Processing</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Upload Contracts</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Upload PDF or DOCX contracts for intelligent analysis. Our system extracts clauses, 
          creates searchable chunks, and prepares your documents for Q&A.
        </p>
      </div>

      {/* Upload Area */}
      <Card className={`shadow-card transition-smooth ${dragActive ? 'shadow-glow border-primary' : ''}`}>
        <CardContent className="pt-6">
          <div
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-smooth ${
              dragActive ? 'border-primary bg-accent' : 'border-muted'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Drop contracts here or click to upload</h3>
            <p className="text-muted-foreground mb-4">
              Supports PDF, DOCX files up to 50MB
            </p>
            <input
              type="file"
              multiple
              accept=".pdf,.docx"
              onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload">
              <Button variant="outline" className="cursor-pointer">
                <Upload className="w-4 h-4 mr-2" />
                Choose Files
              </Button>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Recent Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(doc.status)}
                    <div>
                      <h3 className="font-medium">{doc.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {doc.size} • Uploaded {doc.uploaded_at}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusBadge(doc.status)}
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                {doc.status === 'processing' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Processing...</span>
                      <span>{Math.round(doc.progress)}%</span>
                    </div>
                    <Progress value={doc.progress} className="h-2" />
                  </div>
                )}
                
                {doc.status === 'completed' && (
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Pages</div>
                      <div className="font-medium">{doc.pages}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Elements</div>
                      <div className="font-medium">{doc.elements_extracted}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Chunks</div>
                      <div className="font-medium">{doc.chunks_created}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {documents.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No documents uploaded yet. Upload your first contract to get started.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Processing Info */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>How Processing Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium">Extract Structure</h3>
              <p className="text-sm text-muted-foreground">
                OCR text, identify sections, headings, tables, and clauses with precise coordinates.
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium">Create Chunks</h3>
              <p className="text-sm text-muted-foreground">
                Split into semantic chunks, compute embeddings, and build searchable index.
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium">Ready for Q&A</h3>
              <p className="text-sm text-muted-foreground">
                Document is indexed and ready for intelligent question answering.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UploadInterface;