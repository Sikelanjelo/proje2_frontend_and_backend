import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Eye, EyeOff, Mail, Phone, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../hooks/use-toast";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register, loading } = useAuth();
  const { toast } = useToast();
  
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState("email"); // "email" or "phone"
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    first_name: "",
    last_name: "",
    birthDate: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      let result;
      
      if (isLogin) {
        // Login
        const credentials = {
          email: loginMethod === "email" ? formData.email : formData.email, // Phone login not implemented yet
          password: formData.password
        };
        
        result = await login(credentials);
      } else {
        // Register
        const userData = {
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          phone: loginMethod === "phone" ? formData.phone : null,
          password: formData.password
        };
        
        result = await register(userData);
      }
      
      if (result.success) {
        toast({
          title: isLogin ? "Welcome back!" : "Account created!",
          description: isLogin ? "Successfully logged in" : "Your account has been created successfully"
        });
        
        navigate('/');
      } else {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft size={20} />
            <span>Back to Airbnb</span>
          </Link>
          
          <div className="text-center">
            <Link to="/" className="text-2xl font-bold text-[#FF5A5F]">
              airbnb
            </Link>
          </div>
        </div>

        <Card className="p-8 shadow-lg">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              {isLogin ? "Welcome back" : "Finish signing up"}
            </h1>
            <p className="text-gray-600">
              {isLogin ? "Sign in to your account" : "Create your Airbnb account"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="First name"
                    value={formData.first_name}
                    onChange={(e) => handleInputChange("first_name", e.target.value)}
                    className="rounded-lg"
                  />
                  <Input
                    placeholder="Last name"
                    value={formData.last_name}
                    onChange={(e) => handleInputChange("last_name", e.target.value)}
                    className="rounded-lg"
                  />
                </div>
                
                <Input
                  type="date"
                  placeholder="Birthdate"
                  value={formData.birthDate}
                  onChange={(e) => handleInputChange("birthDate", e.target.value)}
                  className="rounded-lg"
                />
              </>
            )}

            {/* Login Method Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setLoginMethod("email")}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-colors ${
                  loginMethod === "email" 
                    ? "bg-white text-gray-900 shadow-sm" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Mail size={16} />
                <span>Email</span>
              </button>
              <button
                type="button"
                onClick={() => setLoginMethod("phone")}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-colors ${
                  loginMethod === "phone" 
                    ? "bg-white text-gray-900 shadow-sm" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Phone size={16} />
                <span>Phone</span>
              </button>
            </div>

            {loginMethod === "email" ? (
              <Input
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="rounded-lg"
              />
            ) : (
              <div className="flex space-x-2">
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+33">🇫🇷 +33</option>
                </select>
                <Input
                  type="tel"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="rounded-lg flex-1"
                />
              </div>
            )}

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="rounded-lg pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#FF5A5F] hover:bg-[#E00007] text-white font-medium py-3 rounded-lg"
            >
              {isLogin ? "Continue" : "Agree and continue"}
            </Button>
          </form>

          <div className="mt-6">
            <Separator className="mb-6" />
            
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full rounded-lg flex items-center justify-center space-x-3 py-3"
              >
                <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" className="w-5 h-5" />
                <span>Continue with Google</span>
              </Button>
              
              <Button
                variant="outline"
                className="w-full rounded-lg flex items-center justify-center space-x-3 py-3"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" className="w-5 h-5" />
                <span>Continue with Apple</span>
              </Button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-[#FF5A5F] hover:underline font-medium"
              >
                {isLogin ? "Sign up" : "Log in"}
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;