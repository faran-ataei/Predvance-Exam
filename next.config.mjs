/** @type {import('next').NextConfig} */

const nextConfig = {
    reactCompiler: true, 
    
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'h8dxkfmaphn8o0p3.public.blob.vercel-storage.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'stepmediasoftware.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'digitalcatalyst.in',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'www.ecot.edu.pk',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'miro.medium.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'www.jeffbullas.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'stg-uploads.slidenest.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'analyticsstepsfiles.s3.ap-south-1.amazonaws.com', 
                port: '',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;