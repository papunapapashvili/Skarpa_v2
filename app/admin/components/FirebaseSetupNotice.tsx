'use client';

import { AlertCircle, ExternalLink } from 'lucide-react';

export default function FirebaseSetupNotice() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
            <AlertCircle className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Firebase Setup Required</h1>
            <p className="text-sm text-gray-600">Admin panel requires Firebase configuration</p>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800 mb-2">
                Firebase is not configured
              </h3>
              <p className="text-sm text-yellow-700">
                The admin panel requires Firebase Firestore to store and display visitor location data.
                Please follow the setup instructions below.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Quick Setup (3 Steps)</h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Create Firebase Project</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Go to Firebase Console and create a new project
                  </p>
                  <a
                    href="https://console.firebase.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                  >
                    Open Firebase Console
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Create Firestore Database</h3>
                  <p className="text-sm text-gray-600">
                    In Firebase Console → Build → Firestore Database → Create Database (Test Mode)
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Add Environment Variables</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Create a <code className="bg-gray-100 px-2 py-1 rounded text-xs">.env.local</code> file in your project root with:
                  </p>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs font-mono overflow-x-auto">
                    <pre>{`NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abc123
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Admin password
NEXT_PUBLIC_ADMIN_PASSWORD=admin747`}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">📝 Documentation Available</h3>
            <p className="text-sm text-blue-800 mb-2">
              See these files in your project root for detailed instructions:
            </p>
            <ul className="text-sm text-blue-700 space-y-1 ml-4">
              <li>• <code className="bg-white px-2 py-0.5 rounded">QUICK_START_GEOLOCATION.md</code></li>
              <li>• <code className="bg-white px-2 py-0.5 rounded">ADMIN_QUICK_REFERENCE.md</code></li>
              <li>• <code className="bg-white px-2 py-0.5 rounded">firebase.config.template.txt</code></li>
            </ul>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              After adding the environment variables, restart your development server:
            </p>
            <div className="bg-gray-900 text-gray-100 p-3 rounded-lg text-sm font-mono mt-2">
              npm run dev
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

