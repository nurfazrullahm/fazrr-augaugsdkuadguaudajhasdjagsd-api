import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Heart, CheckCircle, AlertCircle, Zap, Lock, Star, Loader2 } from "lucide-react";

interface LikesResponse {
  uid: string;
  name: string;
  likes: number;
  likesBefore: number;
  likesAfter: number;
  success: boolean;
  message: string;
  developer: string;
}

type ViewState = 'input' | 'results' | 'error';

export default function LikesBooster() {
  const [uid, setUid] = useState("");
  const [viewState, setViewState] = useState<ViewState>('input');
  const [playerData, setPlayerData] = useState<LikesResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const { toast } = useToast();

  const addLikesMutation = useMutation({
    mutationFn: async (uid: string) => {
      const response = await apiRequest("POST", "/api/likes", { uid });
      return response.json() as Promise<LikesResponse>;
    },
    onSuccess: (data) => {
      setPlayerData(data);
      setViewState('results');
      toast({
        title: "نجحت العملية!",
        description: "تم إضافة 100 لايك بنجاح",
      });
    },
    onError: (error: any) => {
      const message = error.message || "حدث خطأ غير متوقع";
      setErrorMessage(message);
      setViewState('error');
      toast({
        title: "خطأ",
        description: message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid.trim()) {
      setErrorMessage("الرجاء إدخال معرف الحساب");
      setViewState('error');
      return;
    }
    addLikesMutation.mutate(uid.trim());
  };

  const resetToInput = () => {
    setViewState('input');
    setUid("");
    setPlayerData(null);
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-slate-purple relative">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-10 pattern-dots"></div>

      {/* Header */}
      <header className="relative z-10 pt-8 pb-4">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 bg-gradient-purple-pink bg-clip-text text-transparent">
            زيادة اللايكات
          </h1>
          <p className="text-slate-300 text-lg">احصل على 100 لايك إضافي لحسابك</p>
          <div className="mt-4 inline-flex items-center px-4 py-2 bg-gradient-purple-pink rounded-full">
            <span className="text-white font-semibold">by: MOSSA VIP</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          
          {/* Input Section */}
          {viewState === 'input' && (
            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-8 shadow-2xl">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-purple-pink rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">أدخل معرف الحساب</h2>
                <p className="text-slate-300">أدخل UID الخاص بحسابك للحصول على لايكات إضافية</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="uid-input" className="block text-white font-semibold mb-2">
                    معرف الحساب (UID)
                  </Label>
                  <Input
                    id="uid-input"
                    data-testid="input-uid"
                    type="text"
                    placeholder="مثال: 123456789"
                    value={uid}
                    onChange={(e) => setUid(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  data-testid="button-submit"
                  disabled={addLikesMutation.isPending}
                  className="w-full bg-gradient-purple-pink hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 transition-all duration-300 transform hover:scale-105"
                >
                  {addLikesMutation.isPending ? (
                    <>
                      <Loader2 className="animate-spin ml-2 h-5 w-5" />
                      جاري المعالجة...
                    </>
                  ) : (
                    "زيادة اللايكات"
                  )}
                </Button>
              </form>
            </Card>
          )}

          {/* Results Section */}
          {viewState === 'results' && playerData && (
            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-8 shadow-2xl">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-green-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">تمت العملية بنجاح!</h2>
              </div>

              {/* Player Info Card */}
              <div className="bg-slate-700/50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-white mb-4 text-center">معلومات اللاعب</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">اسم اللاعب:</span>
                    <span className="text-white font-semibold" data-testid="text-playername">
                      {playerData.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Before/After Cards */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Before Card */}
                <div className="bg-gradient-red-orange/20 border border-red-500/30 rounded-xl p-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">❤️</div>
                    <h4 className="text-lg font-bold text-white mb-2">اللايكات قبل:</h4>
                    <div className="text-2xl font-bold text-red-400" data-testid="text-likes-before">
                      {playerData.likesBefore}
                    </div>
                  </div>
                </div>

                {/* After Card */}
                <div className="bg-gradient-green-emerald/20 border border-green-500/30 rounded-xl p-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">💚</div>
                    <h4 className="text-lg font-bold text-white mb-2">اللايكات بعد:</h4>
                    <div className="text-2xl font-bold text-green-400" data-testid="text-likes-after">
                      {playerData.likesAfter}
                    </div>
                  </div>
                </div>
              </div>

              {/* Success Message */}
              <div className="text-center p-6 bg-gradient-green-emerald/10 border border-green-500/30 rounded-xl">
                <p className="text-green-400 font-semibold mb-2" data-testid="text-success-message">
                  تم إضافة 100 لايك بنجاح!
                </p>
                <p className="text-slate-300 text-sm">by: MOSSA VIP</p>
              </div>

              {/* Reset Button */}
              <div className="text-center mt-6">
                <Button
                  onClick={resetToInput}
                  data-testid="button-reset"
                  className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-6"
                >
                  زيادة لايكات لحساب آخر
                </Button>
              </div>
            </Card>
          )}

          {/* Error Section */}
          {viewState === 'error' && (
            <Card className="bg-red-500/10 border border-red-500/30 p-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-red-400 mb-2">خطأ في العملية</h2>
                <p className="text-red-300 mb-4" data-testid="text-error-message">
                  {errorMessage}
                </p>
                <Button
                  onClick={resetToInput}
                  data-testid="button-retry"
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6"
                >
                  حاول مرة أخرى
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Features Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700 p-6 text-center">
              <div className="text-4xl mb-4">
                <Zap className="w-12 h-12 mx-auto text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">سريع وفعال</h3>
              <p className="text-slate-300 text-sm">احصل على لايكات إضافية في ثوانٍ معدودة</p>
            </Card>
            
            <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700 p-6 text-center">
              <div className="text-4xl mb-4">
                <Lock className="w-12 h-12 mx-auto text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">آمن ومضمون</h3>
              <p className="text-slate-300 text-sm">نحمي بياناتك ونضمن أمان حسابك</p>
            </Card>
            
            <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700 p-6 text-center">
              <div className="text-4xl mb-4">
                <Star className="w-12 h-12 mx-auto text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">مجاني تماماً</h3>
              <p className="text-slate-300 text-sm">استخدم الخدمة مجاناً دون أي قيود</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
