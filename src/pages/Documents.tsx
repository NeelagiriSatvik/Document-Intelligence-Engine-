import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Eye,
  Calendar,
  FileIcon,
  BarChart3
} from 'lucide-react';

const Documents = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const documents = [
    {
      id: 'doc_123',
      title: 'Master Service Agreement - TechCorp.pdf',
      status: 'active',
      pages: 24,
      clauses: 156,
      lastQueried: '2 hours ago',
      uploadDate: '2024-01-15',
      size: '2.4 MB',
      tags: ['MSA', 'Technology', 'Multi-year']
    },
    {
      id: 'doc_124', 
      title: 'Employment Contract - Jane Smith.pdf',
      status: 'active',
      pages: 12,
      clauses: 78,
      lastQueried: '1 day ago',
      uploadDate: '2024-01-14',
      size: '1.8 MB',
      tags: ['Employment', 'Executive', 'Stock Options']
    },
    {
      id: 'doc_125',
      title: 'NDA - Supplier Onboarding.pdf',
      status: 'archived',
      pages: 8,
      clauses: 34,
      lastQueried: '2 weeks ago',
      uploadDate: '2024-01-01',
      size: '1.2 MB',
      tags: ['NDA', 'Supplier', 'Standard']
    }
  ];

  const handleUploadNew = () => {
    navigate('/upload');
  };

  const handleViewDocument = (docId: string, title: string) => {
    toast({
      title: "Opening document",
      description: `Opening ${title} in viewer...`,
    });
  };

  const handleSearchDocument = (docId: string, title: string) => {
    toast({
      title: "Starting search",
      description: `Redirecting to search for ${title}...`,
    });
    navigate('/', { state: { documentId: docId } });
  };

  const handleDeleteDocument = (docId: string, title: string) => {
    toast({
      title: "Document deleted",
      description: `${title} has been removed from your library.`,
      variant: "destructive",
    });
  };

  const handleExport = () => {
    toast({
      title: "Exporting documents",
      description: "Preparing document list for download...",
    });
  };

  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Contract Library</h1>
            <p className="text-muted-foreground">
              Manage and analyze your uploaded contracts
            </p>
          </div>
          <Button onClick={handleUploadNew}>
            <FileText className="w-4 h-4 mr-2" />
            Upload New Contract
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <FileText className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold">24</div>
                  <div className="text-sm text-muted-foreground">Total Contracts</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <Search className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold">1,247</div>
                  <div className="text-sm text-muted-foreground">Queries Answered</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold">94.2%</div>
                  <div className="text-sm text-muted-foreground">Avg Confidence</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <Calendar className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm text-muted-foreground">This Month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex space-x-4">
              <div className="flex-1">
                <Input 
                  placeholder="Search contracts by title, content, or tags..."
                  className="w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Documents List */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredDocuments.length === 0 && searchQuery ? (
                <div className="text-center py-8 text-muted-foreground">
                  No documents found matching "{searchQuery}". Try a different search term.
                </div>
              ) : filteredDocuments.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No documents available. Upload your first contract to get started.
                </div>
              ) : (
                filteredDocuments.map((doc) => (
                <div key={doc.id} className="border rounded-lg p-4 hover:shadow-card transition-smooth">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileIcon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-medium">{doc.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{doc.pages} pages</span>
                          <span>{doc.clauses} clauses</span>
                          <span>{doc.size}</span>
                          <span>Uploaded {doc.uploadDate}</span>
                        </div>
                        <div className="flex space-x-2">
                          {doc.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <div className="text-right text-sm">
                        <div className="text-muted-foreground">Last queried</div>
                        <div>{doc.lastQueried}</div>
                      </div>
                      <Badge variant={doc.status === 'active' ? 'default' : 'secondary'}>
                        {doc.status}
                      </Badge>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleViewDocument(doc.id, doc.title)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleSearchDocument(doc.id, doc.title)}
                      >
                        <Search className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDeleteDocument(doc.id, doc.title)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )))
              }
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Documents;