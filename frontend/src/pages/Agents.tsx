import React, { useState, useEffect } from 'react';
import { apiClient } from '../services/api';

interface Agent {
  id: string;
  name: string;
  description: string;
  status: string;
}

const Agents: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/agents');
      setAgents(response.data);
    } catch (error) {
      console.error('Error fetching agents:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Agents</h2>
      
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Create Agent
      </button>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-800">Name</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-800">Description</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-800">Status</th>
              </tr>
            </thead>
            <tbody>
              {agents.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-500">
                    No agents found
                  </td>
                </tr>
              ) : (
                agents.map((agent) => (
                  <tr key={agent.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4">{agent.name}</td>
                    <td className="px-6 py-4">{agent.description}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded">
                        {agent.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Agents;
