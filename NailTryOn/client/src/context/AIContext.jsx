import React, { createContext, useContext, useState } from 'react';
import * as aiService from '../services/aiService';
import { useAuth } from './AuthContext';

const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const [recommendations, setRecommendations] = useState(null);
  const [skinTone, setSkinTone] = useState(null);
  const [overallAdvice, setOverallAdvice] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const fetchRecommendations = async (handImage, stylePreferences) => {
    if (!user) {
      throw new Error('Please login to get personalized AI recommendations.');
    }

    setLoading(true);
    try {
      const token = await user.getIdToken();
      const data = await aiService.getRecommendations(handImage, stylePreferences, token);
      
      setRecommendations(data.recommendations);
      setSkinTone(data.skinTone);
      setOverallAdvice(data.overallAdvice);
      
      return data;
    } catch (error) {
      console.error('AI Recommendations Fetch Error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const clearRecommendations = () => {
    setRecommendations(null);
    setSkinTone(null);
    setOverallAdvice(null);
  };

  return (
    <AIContext.Provider value={{ 
      recommendations, 
      skinTone, 
      overallAdvice, 
      loading, 
      fetchRecommendations, 
      clearRecommendations 
    }}>
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => useContext(AIContext);
