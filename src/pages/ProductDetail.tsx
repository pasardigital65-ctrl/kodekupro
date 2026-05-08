import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "@/src/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  ShoppingCart, 
  Star, 
  ExternalLink, 
  Download, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowLeft,
  ChevronRight,
  Code,
  Sparkles
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useAuth } from "@/src/AuthProvider";
import ReactMarkdown from 'react-markdown';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*, categories(*)")
        .eq("slug", slug)
        .single();
      
      if (data) {
        setProduct(data);
        setActiveImage(data.thumbnail_url);
      } else {
        toast.error("Product not found");
        navigate("/explore");
      }
      setLoading(false);
    }
    fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!user) {
      toast.info("Silakan login untuk melanjutkan pembelian.");
      navigate("/auth");
      return;
    }
    // Redirect direct to checkout for simplicity in this demo
    navigate(`/checkout/${product.id}`);
  };

  if (loading) return (
    <div className="container mx-auto px-4 py-20 flex justify-center">
      <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full"></div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-tech text-muted-foreground uppercase tracking-widest">
        <Link to="/" className="hover:text-primary">Beranda</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/explore" className="hover:text-primary">Eksplor</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Images & Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="aspect-video rounded-3xl overflow-hidden border border-border bg-card relative group">
              <img src={activeImage || undefined} alt={product.name} className="w-full h-full object-cover" />
              {product.preview_url && (
                <Button size="sm" variant="secondary" className="absolute bottom-4 right-4 gap-2 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity" render={<a href={product.preview_url} target="_blank" rel="noopener noreferrer" />}>
                  <ExternalLink className="h-4 w-4" /> DEMO LIVE
                </Button>
              )}
            </div>
          </div>

          <Tabs defaultValue="description" className="w-full">
            <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-12 gap-8 px-0">
              <TabsTrigger value="description" className="px-0 py-4 font-tech tracking-wider uppercase text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary">DESKRIPSI</TabsTrigger>
              <TabsTrigger value="license" className="px-0 py-4 font-tech tracking-wider uppercase text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary">DETAIL LISENSI</TabsTrigger>
              <TabsTrigger value="reviews" className="px-0 py-4 font-tech tracking-wider uppercase text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary">ULASAN</TabsTrigger>
            </TabsList>
            <div className="py-8">
              <TabsContent value="description" className="mt-0 space-y-6">
                {product.preview_url && (
                  <div className="p-6 border border-primary/20 bg-primary/5 rounded-2xl space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                          <ExternalLink className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-tech text-xs uppercase tracking-widest font-bold">Demo Live Preview</h4>
                          <p className="text-[10px] text-muted-foreground uppercase">Coba aplikasi sebelum membeli</p>
                        </div>
                      </div>
                      <Button size="sm" className="font-tech text-[10px]" asChild>
                        <a href={product.preview_url} target="_blank" rel="noopener noreferrer">BUKA DEMO</a>
                      </Button>
                    </div>
                    
                    {product.demo_access && (
                      <div className="pt-4 border-t border-primary/10">
                        <div className="flex items-center gap-2 mb-2">
                           <ShieldCheck className="h-3 w-3 text-primary" />
                           <span className="text-[10px] font-tech uppercase text-primary font-bold">Kredensial Akses Demo</span>
                        </div>
                        <div className="bg-background/50 rounded-lg p-3 font-mono text-xs border border-border/50 text-muted-foreground whitespace-pre-wrap">
                          {product.demo_access}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="prose prose-invert max-w-none prose-p:text-muted-foreground prose-headings:font-tech prose-headings:uppercase prose-headings:tracking-tighter">
                  <ReactMarkdown>{product.description || "Tidak ada deskripsi."}</ReactMarkdown>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  <div className="p-4 border border-border rounded-xl bg-card/30 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-tech tracking-wider">Bahasa</span>
                    <p className="font-mono text-sm">{product.tags?.[0] || 'Clean Code'}</p>
                  </div>
                  <div className="p-4 border border-border rounded-xl bg-card/30 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-tech tracking-wider">Versi</span>
                    <p className="font-mono text-sm">v1.2.0</p>
                  </div>
                  <div className="p-4 border border-border rounded-xl bg-card/30 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-tech tracking-wider">Pembaruan</span>
                    <p className="font-mono text-sm">{new Date(product.updated_at).toLocaleDateString()}</p>
                  </div>
                  <div className="p-4 border border-border rounded-xl bg-card/30 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-tech tracking-wider">File</span>
                    <p className="font-mono text-sm">JS/TS/CSS</p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="license" className="mt-0">
                <div className="space-y-6">
                  <div className="p-6 border border-border bg-card/20 rounded-2xl space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><CheckCircle2 className="text-primary h-5 w-5" /> Lisensi Standar</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                      <li>Gunakan untuk 1 (satu) klien atau proyek pribadi.</li>
                      <li>Dilarang menjual kembali produk ini tanpa modifikasi total.</li>
                      <li>Berhak mendapatkan update gratis selamanya.</li>
                    </ul>
                  </div>
                   <div className="p-6 border border-border bg-card/20 rounded-2xl space-y-4 opacity-70">
                    <h4 className="font-bold flex items-center gap-2"><Sparkles className="text-accent h-5 w-5" /> Lisensi Extended</h4>
                    <p className="text-sm text-muted-foreground">Gunakan untuk proyek komersial tak terbatas atau produk SaaS yang dijual kembali.</p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-0">
                <div className="py-20 text-center space-y-4 border border-dashed border-border rounded-3xl">
                  <Star className="h-10 w-10 text-muted-foreground mx-auto opacity-20" />
                  <p className="text-muted-foreground">Belum ada ulasan untuk produk ini.</p>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Right Column: Pricing & Sidebar */}
        <div className="space-y-6">
          <Card className="code-card border-none shadow-2xl overflow-hidden sticky top-24">
            <div className="bg-primary/10 p-6 border-b border-border">
              <span className="text-[10px] font-tech text-primary uppercase tracking-widest font-bold">Lisensi Standar</span>
              <div className="mt-1 flex items-end gap-2">
                 <span className="text-4xl font-tech font-bold tracking-tighter">Rp { (product.sale_price || product.price).toLocaleString('id-ID') }</span>
                 {product.sale_price && (
                   <span className="text-sm text-muted-foreground line-through mb-1">Rp { product.price.toLocaleString('id-ID') }</span>
                 )}
              </div>
            </div>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  <span>Kualitas dikurasi KODEKU</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="text-primary h-4 w-4" />
                  <span>Termasuk update selamanya</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <ShieldCheck className="text-primary h-4 w-4" />
                  <span>Pengiriman instan otomatis</span>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Button className="w-full h-14 text-lg font-tech group" onClick={handleAddToCart}>
                  BELI SEKARANG <ShoppingCart className="ml-2 h-5 w-5 group-hover:-translate-y-1 transition-transform" />
                </Button>
                <Button variant="outline" className="w-full h-12 font-tech gap-2">
                   TAMBAH KE WISHLIST
                </Button>
              </div>
            </CardContent>
            <div className="bg-muted/50 p-4 border-t border-border flex justify-center gap-6">
               <div className="flex flex-col items-center gap-1 group cursor-help">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-[10px] font-tech uppercase text-muted-foreground">{product.rating || "5.0"} Rating</span>
               </div>
               <div className="flex flex-col items-center gap-1 group cursor-help">
                  <Download className="h-5 w-5 text-primary" />
                  <span className="text-[10px] font-tech uppercase text-muted-foreground">120 Terjual</span>
               </div>
            </div>
          </Card>

          <div className="p-6 border border-border rounded-3xl bg-card/20 space-y-4">
             <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full border border-border bg-muted flex items-center justify-center">
                   <Code className="h-6 w-6 text-primary" />
                </div>
                <div>
                   <h5 className="font-bold text-sm">Elite Author</h5>
                   <p className="text-[10px] font-tech uppercase text-muted-foreground">Vendor Terverifikasi</p>
                </div>
             </div>
             <Separator className="bg-border" />
             <Button variant="ghost" size="sm" className="w-full text-xs font-tech text-muted-foreground">LIHAT PORTOFOLIO</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
