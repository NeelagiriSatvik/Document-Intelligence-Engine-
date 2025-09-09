import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, FileText, ExternalLink, Star, AlertCircle } from 'lucide-react';

interface Citation {
  doc_id: string;
  clause_id: string;
  section_path: string[];
  page: number;
  quote: string;
  char_start: number;
  char_end: number;
}

interface Answer {
  answer: string;
  citations: Citation[];
  reasoning: string;
  confidence: number;
  not_found: boolean;
  retrieval_debug: {
    query_id: string;
    rewrite_count: number;
    dense_hits: number;
    bm25_hits: number;
    reranked_count: number;
  };
}

const SearchInterface = () => {
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);

  // Mock answer data for demonstration
  const mockAnswer: Answer = {
    answer: "The contract includes a limitation of liability clause in Section 12.3 that caps damages at the total amount paid under this agreement in the twelve (12) months preceding the claim, with exceptions for gross negligence, willful misconduct, and breach of confidentiality obligations.",
    citations: [
      {
        doc_id: "doc_123",
        clause_id: "cl_12_3",
        section_path: ["12", "Limitation of Liability", "12.3"],
        page: 15,
        quote: "In no event shall either party's liability exceed the total amount paid under this agreement in the twelve (12) months preceding the claim",
        char_start: 1250,
        char_end: 1398
      },
      {
        doc_id: "doc_123", 
        clause_id: "cl_12_3_exceptions",
        section_path: ["12", "Limitation of Liability", "12.3", "Exceptions"],
        page: 15,
        quote: "except in cases of gross negligence, willful misconduct, or breach of confidentiality obligations",
        char_start: 1450,
        char_end: 1547
      }
    ],
    reasoning: "The contract explicitly states liability limitations in Section 12.3, with a monetary cap tied to recent payments and specific carve-outs for serious misconduct.",
    confidence: 0.92,
    not_found: false,
    retrieval_debug: {
      query_id: "q_456",
      rewrite_count: 2,
      dense_hits: 47,
      bm25_hits: 52,
      reranked_count: 8
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) {
      toast({
        title: "Please enter a question",
        description: "Enter a question about your contracts to get started.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    toast({
      title: "Searching contracts",
      description: "Analyzing your question and searching for relevant clauses...",
    });
    
    // Simulate API call
    setTimeout(() => {
      setAnswer(mockAnswer);
      setIsLoading(false);
      
      toast({
        title: "Search completed",
        description: "Found relevant information in your contracts.",
      });
    }, 1500);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'bg-confidence-high text-success';
    if (confidence >= 0.6) return 'bg-confidence-medium text-warning';
    return 'bg-confidence-low text-destructive';
  };

  const getConfidenceIcon = (confidence: number) => {
    if (confidence >= 0.8) return Star;
    if (confidence >= 0.6) return AlertCircle;
    return AlertCircle;
  };

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Ask Questions About Your Contracts</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Get precise answers with exact clause references, page numbers, and confidence scores. 
          Our AI analyzes your contracts to provide verifiable insights.
        </p>
      </div>

      {/* Search Bar */}
      <Card className="shadow-card">
        <CardContent className="pt-6">
          <div className="flex space-x-4">
            <div className="flex-1">
              <Input
                placeholder="What are the liability limitations in this contract?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="text-lg"
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={!query.trim() || isLoading}
              className="px-8"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              {!isLoading && <span className="ml-2">Search</span>}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Answer Display */}
      {answer && (
        <div className="space-y-6">
          {/* Main Answer */}
          <Card className="shadow-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Answer</span>
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge className={getConfidenceColor(answer.confidence)}>
                    {Math.round(answer.confidence * 100)}% confidence
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">{answer.answer}</p>
              
              <div className="border-t pt-4">
                <h4 className="font-medium text-sm text-muted-foreground mb-2">Reasoning</h4>
                <p className="text-sm text-muted-foreground">{answer.reasoning}</p>
              </div>
            </CardContent>
          </Card>

          {/* Citations */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Supporting Citations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {answer.citations.map((citation, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">
                        Page {citation.page}
                      </Badge>
                      <Badge variant="outline">
                        {citation.section_path.join(' > ')}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-4 h-4" />
                      <span className="ml-1">Jump to clause</span>
                    </Button>
                  </div>
                  
                  <blockquote className="citation-bg border-l-4 border-primary pl-4 py-2 italic">
                    "{citation.quote}"
                  </blockquote>
                  
                  <div className="text-xs text-muted-foreground">
                    Clause ID: {citation.clause_id} • Characters: {citation.char_start}-{citation.char_end}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Debug Info */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-sm">Retrieval Debug Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Query ID</div>
                  <div className="font-mono">{answer.retrieval_debug.query_id}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Rewrites</div>
                  <div>{answer.retrieval_debug.rewrite_count}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Dense Hits</div>
                  <div>{answer.retrieval_debug.dense_hits}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">BM25 Hits</div>
                  <div>{answer.retrieval_debug.bm25_hits}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Reranked</div>
                  <div>{answer.retrieval_debug.reranked_count}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Example Questions */}
      {!answer && (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Example Questions</CardTitle>
            <p className="text-sm text-muted-foreground">
              Click any question to get started, or write your own
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "What are the liability limitations in this contract?",
                "How long is the termination notice period?", 
                "What are the payment terms and conditions?",
                "Are there any confidentiality clauses?",
                "What happens if either party breaches the contract?",
                "What is the governing law for this agreement?",
                "Who are the parties to this agreement?",
                "What are the deliverables and timelines?",
                "Are there any penalty clauses for late delivery?",
                "What intellectual property terms are included?"
              ].map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="text-left h-auto p-4 justify-start hover:shadow-card transition-smooth"
                  onClick={() => {
                    setQuery(question);
                    toast({
                      title: "Question selected",
                      description: "Click Search to find the answer in your contracts.",
                    });
                  }}
                >
                  <Search className="w-4 h-4 mr-2 flex-shrink-0 text-muted-foreground" />
                  <span>{question}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SearchInterface;