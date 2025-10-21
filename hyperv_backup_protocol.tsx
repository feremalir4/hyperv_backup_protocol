import React, { useState } from 'react';
import { Server, HardDrive, Network, AlertTriangle, CheckCircle, Clock, Shield, Database, Copy, RefreshCw } from 'lucide-react';

const BackupProtocol = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (section, item) => {
    setCheckedItems(prev => ({
      ...prev,
      [`${section}-${item}`]: !prev[`${section}-${item}`]
    }));
  };

  const tabs = [
    { id: 'overview', name: 'Resumen Ejecutivo', icon: Shield },
    { id: 'backup', name: 'Estrategia Backup', icon: Database },
    { id: 'replica', name: 'Réplica Hyper-V', icon: Copy },
    { id: 'network', name: 'Diseño de Red', icon: Network },
    { id: 'contingency', name: 'Contingencia', icon: AlertTriangle },
    { id: 'procedures', name: 'Procedimientos', icon: CheckCircle }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-6 mb-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <Server className="w-12 h-12" />
            <div>
              <h1 className="text-3xl font-bold">Protocolo de Seguridad y Backup</h1>
              <p className="text-blue-100 mt-1">Infraestructura Hyper-V - 2 Servidores Críticos</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 shadow-lg scale-105'
                    : 'bg-slate-800 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.name}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-slate-800 rounded-lg p-6 shadow-xl">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Arquitectura Actual</h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-900 p-4 rounded-lg border-2 border-blue-500">
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <Server className="w-5 h-5 text-blue-400" />
                    Host 1 - Servidor Físico
                  </h3>
                  <ul className="space-y-1 text-sm text-slate-300">
                    <li>• VM: Servidor de Facturación</li>
                    <li>• Backup: Windows Server Backup</li>
                    <li>• Disco dedicado para copias</li>
                  </ul>
                </div>
                
                <div className="bg-slate-900 p-4 rounded-lg border-2 border-cyan-500">
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <Server className="w-5 h-5 text-cyan-400" />
                    Host 2 - Servidor Físico
                  </h3>
                  <ul className="space-y-1 text-sm text-slate-300">
                    <li>• VM: Servidor de Archivos</li>
                    <li>• Backup: Windows Server Backup</li>
                    <li>• Disco dedicado para copias</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-900 to-orange-900 p-4 rounded-lg">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Estrategia 3-2-1 Implementada
                </h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-slate-900 bg-opacity-50 p-3 rounded">
                    <div className="font-bold text-amber-300 mb-1">3 Copias</div>
                    <div className="text-slate-300">Original + 2 backups por VM</div>
                  </div>
                  <div className="bg-slate-900 bg-opacity-50 p-3 rounded">
                    <div className="font-bold text-amber-300 mb-1">2 Medios</div>
                    <div className="text-slate-300">Disco local + Storage externo</div>
                  </div>
                  <div className="bg-slate-900 bg-opacity-50 p-3 rounded">
                    <div className="font-bold text-amber-300 mb-1">1 Offsite</div>
                    <div className="text-slate-300">NAS/Nube externa</div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-900 bg-opacity-30 p-4 rounded-lg border border-green-600">
                  <Clock className="w-8 h-8 text-green-400 mb-2" />
                  <div className="font-bold text-lg">RPO: 4 horas</div>
                  <div className="text-sm text-slate-300">Pérdida máxima de datos</div>
                </div>
                <div className="bg-blue-900 bg-opacity-30 p-4 rounded-lg border border-blue-600">
                  <RefreshCw className="w-8 h-8 text-blue-400 mb-2" />
                  <div className="font-bold text-lg">RTO: 2 horas</div>
                  <div className="text-sm text-slate-300">Tiempo de recuperación</div>
                </div>
                <div className="bg-purple-900 bg-opacity-30 p-4 rounded-lg border border-purple-600">
                  <HardDrive className="w-8 h-8 text-purple-400 mb-2" />
                  <div className="font-bold text-lg">Retención</div>
                  <div className="text-sm text-slate-300">30 días diarios, 12 meses</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Estrategia de Backup Multi-Capa</h2>
              
              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-lg mb-3 text-green-400">Nivel 1: Backup Local (Actual + Mejoras)</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Windows Server Backup (Mantener)</div>
                      <div className="text-slate-400">Frecuencia: Cada 4 horas (00:00, 04:00, 08:00, 12:00, 16:00, 20:00)</div>
                      <div className="text-slate-400">Destino: Disco dedicado en cada host</div>
                      <div className="text-slate-400">Retención: 7 días en disco local</div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-800 p-3 rounded mt-3">
                    <div className="font-semibold mb-2 text-cyan-300">Configuración recomendada PowerShell:</div>
                    <code className="text-xs bg-slate-950 p-2 block rounded text-green-300">
                      wbadmin start backup -backupTarget:E: -include:C: -allCritical -vssFull -quiet
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-blue-500">
                <h3 className="font-bold text-lg mb-3 text-blue-400">Nivel 2: Backup de Datos Específicos (Implementar)</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Database className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Robocopy para datos críticos</div>
                      <div className="text-slate-400 mb-2">Sincronización horaria de carpetas específicas:</div>
                      <ul className="text-slate-400 space-y-1 ml-4">
                        <li>• Facturación: Bases de datos, archivos de transacciones</li>
                        <li>• Archivos: Documentos compartidos, PDFs, contratos</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-slate-800 p-3 rounded mt-3">
                    <div className="font-semibold mb-2 text-cyan-300">Script PowerShell (Tarea programada horaria):</div>
                    <pre className="text-xs bg-slate-950 p-2 rounded text-green-300 overflow-x-auto">
{`# Backup Facturación
robocopy "\\\\VM-Facturacion\\C$\\DatosFacturas" "\\\\NAS\\Backup\\Facturacion" /MIR /R:3 /W:10

# Backup Archivos  
robocopy "\\\\VM-Archivos\\C$\\Compartidos" "\\\\NAS\\Backup\\Archivos" /MIR /R:3 /W:10`}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-purple-500">
                <h3 className="font-bold text-lg mb-3 text-purple-400">Nivel 3: Backup Externo/Offsite (Implementar)</h3>
                <div className="space-y-3 text-sm">
                  <div className="font-semibold">Opciones recomendadas:</div>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-slate-800 p-3 rounded">
                      <div className="font-semibold text-purple-300 mb-1">Opción A: NAS Externo</div>
                      <ul className="text-slate-400 space-y-1">
                        <li>• Synology/QNAP con Hyper-V Backup</li>
                        <li>• Conexión iSCSI dedicada</li>
                        <li>• Backup diario nocturno (02:00)</li>
                        <li>• Retención: 30 días diarios + 12 mensuales</li>
                      </ul>
                    </div>
                    <div className="bg-slate-800 p-3 rounded">
                      <div className="font-semibold text-purple-300 mb-1">Opción B: Cloud Híbrido</div>
                      <ul className="text-slate-400 space-y-1">
                        <li>• Azure Backup para Hyper-V</li>
                        <li>• Veeam Backup & Replication</li>
                        <li>• Duplicati para datos (gratuito)</li>
                        <li>• Encriptación AES-256</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-900 bg-opacity-30 p-4 rounded-lg border border-amber-600">
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Esquema de Retención Propuesto
                </h3>
                <div className="text-sm space-y-1 text-slate-300">
                  <div>• <strong>Diarios:</strong> Últimos 7 días en disco local, últimos 30 en NAS/Cloud</div>
                  <div>• <strong>Semanales:</strong> Domingos de las últimas 8 semanas</div>
                  <div>• <strong>Mensuales:</strong> Primer domingo de cada mes, 12 meses</div>
                  <div>• <strong>Anuales:</strong> Primer backup de enero, 3 años</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'replica' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Réplica Hyper-V entre Hosts</h2>
              
              <div className="bg-gradient-to-r from-blue-900 to-cyan-900 p-4 rounded-lg mb-4">
                <div className="font-bold text-lg mb-2">Arquitectura de Réplica</div>
                <div className="text-sm text-slate-300">
                  VM Facturación (Host 1) ↔ Réplica en Host 2<br />
                  VM Archivos (Host 2) ↔ Réplica en Host 1
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-900 p-4 rounded-lg">
                  <h3 className="font-bold mb-3 text-green-400">Paso 1: Configurar Hyper-V Replica en ambos hosts</h3>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-1'] || false}
                        onChange={() => toggleCheck('replica', '1')}
                        className="w-4 h-4"
                      />
                      <span>Abrir Hyper-V Manager en ambos servidores</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-2'] || false}
                        onChange={() => toggleCheck('replica', '2')}
                        className="w-4 h-4"
                      />
                      <span>Click derecho en servidor → Hyper-V Settings → Replication Configuration</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-3'] || false}
                        onChange={() => toggleCheck('replica', '3')}
                        className="w-4 h-4"
                      />
                      <span>Habilitar "Enable this computer as a Replica server"</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-4'] || false}
                        onChange={() => toggleCheck('replica', '4')}
                        className="w-4 h-4"
                      />
                      <span>Seleccionar autenticación: Kerberos (HTTP) en misma red</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-5'] || false}
                        onChange={() => toggleCheck('replica', '5')}
                        className="w-4 h-4"
                      />
                      <span>Configurar regla de firewall automática</span>
                    </label>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-lg">
                  <h3 className="font-bold mb-3 text-blue-400">Paso 2: Habilitar réplica en cada VM</h3>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-6'] || false}
                        onChange={() => toggleCheck('replica', '6')}
                        className="w-4 h-4"
                      />
                      <span>Click derecho en VM → Enable Replication</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-7'] || false}
                        onChange={() => toggleCheck('replica', '7')}
                        className="w-4 h-4"
                      />
                      <span>Especificar servidor réplica (Host contrario)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-8'] || false}
                        onChange={() => toggleCheck('replica', '8')}
                        className="w-4 h-4"
                      />
                      <span>Frecuencia de réplica: 5 minutos (recomendado para críticos)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-9'] || false}
                        onChange={() => toggleCheck('replica', '9')}
                        className="w-4 h-4"
                      />
                      <span>Puntos de recuperación: 24 horas (288 puntos)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-10'] || false}
                        onChange={() => toggleCheck('replica', '10')}
                        className="w-4 h-4"
                      />
                      <span>Seleccionar discos VHD/VHDX a replicar</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                      <input 
                        type="checkbox" 
                        checked={checkedItems['replica-11'] || false}
                        onChange={() => toggleCheck('replica', '11')}
                        className="w-4 h-4"
                      />
                      <span>Iniciar replicación inicial (puede tomar horas)</span>
                    </label>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-lg">
                  <h3 className="font-bold mb-3 text-purple-400">Paso 3: Monitoreo de réplica</h3>
                  <div className="text-sm space-y-2 text-slate-300">
                    <div>• Verificar estado en Hyper-V Manager → Replication Health</div>
                    <div>• PowerShell: <code className="bg-slate-950 px-2 py-1 rounded text-green-300">Measure-VMReplication</code></div>
                    <div>• Configurar alertas por email en Event Viewer (ID 32022, 32002)</div>
                  </div>
                </div>

                <div className="bg-amber-900 bg-opacity-30 p-4 rounded-lg border border-amber-600">
                  <h3 className="font-bold mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Consideraciones Importantes
                  </h3>
                  <div className="text-sm space-y-1 text-slate-300">
                    <div>• La réplica NO reemplaza el backup, es una capa adicional</div>
                    <div>• Consumo de ancho de banda: ~5-10 Mbps por VM en horario laboral</div>
                    <div>• En failover, la VM réplica estará 5-10 minutos desactualizada máximo</div>
                    <div>• Probar failover mensualmente en horario no productivo</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'network' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Diseño de Red LAN Segmentada</h2>
              
              <div className="bg-gradient-to-r from-purple-900 to-pink-900 p-4 rounded-lg mb-4">
                <div className="font-bold text-lg mb-2">Objetivo: Aislar tráfico de backup sin afectar producción</div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-lg mb-3 text-green-400">VLAN 10 - Red de Producción</h3>
                <div className="text-sm space-y-2">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-slate-800 p-3 rounded">
                      <div className="font-semibold text-green-300 mb-2">Configuración</div>
                      <div className="text-slate-400">
                        • Subnet: 192.168.10.0/24<br />
                        • Gateway: 192.168.10.1<br />
                        • Uso: Tráfico de aplicaciones
                      </div>
                    </div>
                    <div className="bg-slate-800 p-3 rounded">
                      <div className="font-semibold text-green-300 mb-2">Hosts en esta red</div>
                      <div className="text-slate-400">
                        • Host1-Prod: 192.168.10.10<br />
                        • Host2-Prod: 192.168.10.20<br />
                        • VM-Facturación: 192.168.10.100<br />
                        • VM-Archivos: 192.168.10.110
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-blue-500">
                <h3 className="font-bold text-lg mb-3 text-blue-400">VLAN 20 - Red de Backup/Réplica</h3>
                <div className="text-sm space-y-2">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-slate-800 p-3 rounded">
                      <div className="font-semibold text-blue-300 mb-2">Configuración</div>
                      <div className="text-slate-400">
                        • Subnet: 10.0.20.0/24<br />
                        • Sin gateway (red aislada)<br />
                        • Uso: Backup, réplica, gestión
                      </div>
                    </div>
                    <div className="bg-slate-800 p-3 rounded">
                      <div className="font-semibold text-blue-300 mb-2">Hosts en esta red</div>
                      <div className="text-slate-400">
                        • Host1-Backup: 10.0.20.10<br />
                        • Host2-Backup: 10.0.20.20<br />
                        • NAS-Backup: 10.0.20.30<br />
                        • VM-Factura-Backup: 10.0.20.100<br />
                        • VM-Archivos-Backup: 10.0.20.110
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-purple-500">
                <h3 className="font-bold text-lg mb-3 text-purple-400">VLAN 30 - Red iSCSI (Opcional)</h3>
                <div className="text-sm space-y-2">
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-purple-300 mb-2">Para storage compartido</div>
                    <div className="text-slate-400">
                      • Subnet: 10.0.30.0/24<br />
                      • Jumbo Frames (MTU 9000)<br />
                      • Solo si implementas SAN/NAS con iSCSI
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg">
                <h3 className="font-bold text-lg mb-3 text-cyan-400">Configuración Física Requerida</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold mb-2">Cada servidor físico necesita:</div>
                    <div className="space-y-1 text-slate-400">
                      <div>• <strong>NIC 1 (1 Gbps):</strong> Red de producción (VLAN 10) - Switch principal</div>
                      <div>• <strong>NIC 2 (1 Gbps o 10 Gbps):</strong> Red de backup (VLAN 20) - Switch dedicado</div>
                      <div>• <strong>NIC 3 (Opcional):</strong> Gestión/iSCSI (VLAN 30)</div>
                    </div>
                  </div>

                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold mb-2">Configuración en Hyper-V:</div>
                    <div className="space-y-1 text-slate-400">
                      <div>1. Crear Virtual Switch para cada VLAN</div>
                      <div>2. Asignar NIC física correspondiente</div>
                      <div>3. Agregar adaptador virtual a VMs según necesidad</div>
                      <div>4. En VMs: Configurar IPs estáticas para ambas redes</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-4 rounded-lg">
                <h3 className="font-bold mb-3 text-cyan-400">Scripts de Configuración</h3>
                <div className="bg-slate-950 p-3 rounded">
                  <div className="text-xs text-green-300 mb-2">PowerShell - Configurar adaptador de backup en VM:</div>
                  <pre className="text-xs text-green-300 overflow-x-auto">
{`# Agregar adaptador de red para backup
Add-VMNetworkAdapter -VMName "VM-Facturacion" -SwitchName "vSwitch-Backup"

# Dentro de la VM, configurar IP estática
New-NetIPAddress -InterfaceAlias "Ethernet 2" -IPAddress 10.0.20.100 -PrefixLength 24`}
                  </pre>
                </div>
              </div>

              <div className="bg-amber-900 bg-opacity-30 p-4 rounded-lg border border-amber-600">
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Beneficios de la Segmentación
                </h3>
                <div className="text-sm space-y-1 text-slate-300">
                  <div>• <strong>Performance:</strong> Backups no afectan red de producción</div>
                  <div>• <strong>Seguridad:</strong> Tráfico sensible aislado</div>
                  <div>• <strong>QoS:</strong> Priorización de tráfico crítico</div>
                  <div>• <strong>Troubleshooting:</strong> Problemas de red más fáciles de diagnosticar</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contingency' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Protocolos de Contingencia</h2>
              
              <div className="bg-gradient-to-r from-red-900 to-orange-900 p-4 rounded-lg mb-4">
                <div className="font-bold text-lg mb-2">Escenarios de Falla y Respuestas</div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-red-500">
                <h3 className="font-bold text-lg mb-3 text-red-400">Escenario 1: Falla de VM Individual</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-red-300 mb-2">Síntomas:</div>
                    <div className="text-slate-400">VM no responde, servicios caídos, corrupción de datos</div>
                  </div>
                  
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-green-300 mb-2">Acción Inmediata (15 min):</div>
                    <div className="space-y-2 text-slate-400">
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-1'] || false}
                          onChange={() => toggleCheck('cont', '1')}
                          className="w-4 h-4"
                        />
                        <span>1. Verificar estado en Hyper-V Manager</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-2'] || false}
                          onChange={() => toggleCheck('cont', '2')}
                          className="w-4 h-4"
                        />
                        <span>2. Intentar reinicio controlado de la VM</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-3'] || false}
                          onChange={() => toggleCheck('cont', '3')}
                          className="w-4 h-4"
                        />
                        <span>3. Si no responde: Activar VM réplica en host contrario</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-4'] || false}
                          onChange={() => toggleCheck('cont', '4')}
                          className="w-4 h-4"
                        />
                        <span>4. Notificar a usuarios del servicio afectado</span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-blue-300 mb-2">Recuperación (1-2 horas):</div>
                    <div className="text-slate-400">
                      • Diagnosticar causa raíz en VM original<br />
                      • Restaurar desde último backup si es necesario<br />
                      • Sincronizar datos desde réplica activa<br />
                      • Volver a configurar réplica una vez estable
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3 rounded">
                    <div className="text-xs text-cyan-300 mb-2">PowerShell - Failover a réplica:</div>
                    <pre className="text-xs text-green-300 overflow-x-auto">
{`# En el host donde está la réplica
Start-VMFailover -VMName "VM-Facturacion-Replica" -Prepare
Start-VMFailover -VMName "VM-Facturacion-Replica" -Confirm:$false
Start-VM -Name "VM-Facturacion-Replica"`}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-orange-500">
                <h3 className="font-bold text-lg mb-3 text-orange-400">Escenario 2: Falla de Host Físico Completo</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-orange-300 mb-2">Síntomas:</div>
                    <div className="text-slate-400">Servidor no enciende, falla de hardware, pérdida total del host</div>
                  </div>
                  
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-green-300 mb-2">Acción Inmediata (30 min):</div>
                    <div className="space-y-2 text-slate-400">
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-5'] || false}
                          onChange={() => toggleCheck('cont', '5')}
                          className="w-4 h-4"
                        />
                        <span>1. Confirmar que host está completamente inaccesible</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-6'] || false}
                          onChange={() => toggleCheck('cont', '6')}
                          className="w-4 h-4"
                        />
                        <span>2. Activar TODAS las VMs réplica en host operativo</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-7'] || false}
                          onChange={() => toggleCheck('cont', '7')}
                          className="w-4 h-4"
                        />
                        <span>3. Verificar que servicios críticos están funcionando</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-8'] || false}
                          onChange={() => toggleCheck('cont', '8')}
                          className="w-4 h-4"
                        />
                        <span>4. Evaluar recursos: ¿Host operativo puede con ambas VMs?</span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-blue-300 mb-2">Recuperación (4-48 horas según hardware):</div>
                    <div className="text-slate-400">
                      • Diagnosticar falla de hardware (fuente, RAM, disco, motherboard)<br />
                      • Contactar soporte técnico / proveedor de hardware<br />
                      • Si reparación > 24h: Considerar hardware de respaldo<br />
                      • Una vez operativo: Restaurar VMs desde backup más reciente<br />
                      • Reconfigurar réplica bidireccional
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-yellow-500">
                <h3 className="font-bold text-lg mb-3 text-yellow-400">Escenario 3: Corrupción/Pérdida de Datos</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-yellow-300 mb-2">Síntomas:</div>
                    <div className="text-slate-400">Archivos corruptos, base de datos inconsistente, ransomware</div>
                  </div>
                  
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-green-300 mb-2">Acción Inmediata (Crítica - No demorar):</div>
                    <div className="space-y-2 text-slate-400">
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-9'] || false}
                          onChange={() => toggleCheck('cont', '9')}
                          className="w-4 h-4"
                        />
                        <span>1. AISLAR VM afectada de la red inmediatamente</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-10'] || false}
                          onChange={() => toggleCheck('cont', '10')}
                          className="w-4 h-4"
                        />
                        <span>2. Detener replicación para evitar propagar corrupción</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-11'] || false}
                          onChange={() => toggleCheck('cont', '11')}
                          className="w-4 h-4"
                        />
                        <span>3. Identificar punto de corrupción (¿cuándo ocurrió?)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 p-2 rounded">
                        <input 
                          type="checkbox" 
                          checked={checkedItems['cont-12'] || false}
                          onChange={() => toggleCheck('cont', '12')}
                          className="w-4 h-4"
                        />
                        <span>4. Restaurar desde backup ANTERIOR a la corrupción</span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3 rounded">
                    <div className="text-xs text-cyan-300 mb-2">PowerShell - Restauración granular de datos:</div>
                    <pre className="text-xs text-green-300 overflow-x-auto">
{`# Montar backup específico para recuperar archivos
wbadmin start recovery -version:MM/DD/YYYY-HH:MM -itemType:File 
  -items:C:\\DatosFacturas\\archivo.db -recoverytarget:C:\\Temp\\Recovery`}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-purple-500">
                <h3 className="font-bold text-lg mb-3 text-purple-400">Escenario 4: Desastre Total (Incendio, inundación)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-purple-300 mb-2">Requisito previo:</div>
                    <div className="text-slate-400">Backup offsite actualizado (NAS externo o Cloud)</div>
                  </div>
                  
                  <div className="bg-slate-800 p-3 rounded">
                    <div className="font-semibold text-green-300 mb-2">Plan de Recuperación (1-5 días):</div>
                    <div className="text-slate-400">
                      • Conseguir hardware temporal o contratar cloud (Azure/AWS)<br />
                      • Instalar Hyper-V en nueva infraestructura<br />
                      • Restaurar VMs desde backup offsite<br />
                      • Reconfigurar red y servicios<br />
                      • Validar integridad de datos con usuarios
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-900 to-cyan-900 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-3">Contactos de Emergencia</h3>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="bg-slate-900 bg-opacity-50 p-3 rounded">
                    <div className="font-semibold mb-2">Equipo Interno</div>
                    <div className="text-slate-300">
                      • IT Manager: _______________<br />
                      • Técnico de turno: _______________<br />
                      • Responsable de datos: _______________
                    </div>
                  </div>
                  <div className="bg-slate-900 bg-opacity-50 p-3 rounded">
                    <div className="font-semibold mb-2">Proveedores Externos</div>
                    <div className="text-slate-300">
                      • Soporte hardware: _______________<br />
                      • Proveedor NAS/Cloud: _______________<br />
                      • ISP (Internet): _______________
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'procedures' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Procedimientos Operativos</h2>
              
              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-lg mb-3 text-green-400">Mantenimiento Semanal</h3>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-1'] || false}
                      onChange={() => toggleCheck('proc', '1')}
                      className="w-4 h-4"
                    />
                    <span>Verificar estado de todos los backups (logs en E:\Logs\)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-2'] || false}
                      onChange={() => toggleCheck('proc', '2')}
                      className="w-4 h-4"
                    />
                    <span>Revisar Replication Health en Hyper-V Manager</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-3'] || false}
                      onChange={() => toggleCheck('proc', '3')}
                      className="w-4 h-4"
                    />
                    <span>Verificar espacio en discos de backup (mínimo 20% libre)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-4'] || false}
                      onChange={() => toggleCheck('proc', '4')}
                      className="w-4 h-4"
                    />
                    <span>Revisar Event Viewer: errores relacionados con Hyper-V/Backup</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-5'] || false}
                      onChange={() => toggleCheck('proc', '5')}
                      className="w-4 h-4"
                    />
                    <span>Documentar cualquier incidente o anomalía</span>
                  </label>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-blue-500">
                <h3 className="font-bold text-lg mb-3 text-blue-400">Mantenimiento Mensual</h3>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-6'] || false}
                      onChange={() => toggleCheck('proc', '6')}
                      className="w-4 h-4"
                    />
                    <span>Prueba de restauración de backup (alternar entre VMs)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-7'] || false}
                      onChange={() => toggleCheck('proc', '7')}
                      className="w-4 h-4"
                    />
                    <span>Prueba de failover de réplica (fuera de horario productivo)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-8'] || false}
                      onChange={() => toggleCheck('proc', '8')}
                      className="w-4 h-4"
                    />
                    <span>Actualizar Windows Server en hosts (programar con ventana de mantenimiento)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-9'] || false}
                      onChange={() => toggleCheck('proc', '9')}
                      className="w-4 h-4"
                    />
                    <span>Revisar y limpiar backups antiguos según política de retención</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-10'] || false}
                      onChange={() => toggleCheck('proc', '10')}
                      className="w-4 h-4"
                    />
                    <span>Verificar conectividad y velocidad de red de backup</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-11'] || false}
                      onChange={() => toggleCheck('proc', '11')}
                      className="w-4 h-4"
                    />
                    <span>Generar reporte de estado de infraestructura</span>
                  </label>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-purple-500">
                <h3 className="font-bold text-lg mb-3 text-purple-400">Mantenimiento Trimestral</h3>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-12'] || false}
                      onChange={() => toggleCheck('proc', '12')}
                      className="w-4 h-4"
                    />
                    <span>Auditoría completa de seguridad y backups</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-13'] || false}
                      onChange={() => toggleCheck('proc', '13')}
                      className="w-4 h-4"
                    />
                    <span>Revisar y actualizar plan de contingencia</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-14'] || false}
                      onChange={() => toggleCheck('proc', '14')}
                      className="w-4 h-4"
                    />
                    <span>Evaluación de capacidad (storage, CPU, RAM)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-800 p-2 rounded">
                    <input 
                      type="checkbox" 
                      checked={checkedItems['proc-15'] || false}
                      onChange={() => toggleCheck('proc', '15')}
                      className="w-4 h-4"
                    />
                    <span>Limpieza física de servidores (polvo, temperatura)</span>
                  </label>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-lg">
                <h3 className="font-bold text-lg mb-3 text-cyan-400">Scripts de Monitoreo Automatizado</h3>
                <div className="bg-slate-950 p-3 rounded mb-3">
                  <div className="text-xs text-cyan-300 mb-2">PowerShell - Verificar estado de backups:</div>
                  <pre className="text-xs text-green-300 overflow-x-auto whitespace-pre">
{`# Script: Check-BackupStatus.ps1
$hosts = @("Host1", "Host2")
foreach ($h in $hosts) {
    $lastBackup = Invoke-Command -ComputerName $h -ScriptBlock {
        (Get-WBSummary).LastBackupTime
    }
    if ($lastBackup -lt (Get-Date).AddHours(-5)) {
        Send-MailMessage -To "admin@empresa.com" 
          -Subject "ALERTA: Backup retrasado en $h" 
          -Body "Último backup: $lastBackup"
    }
}`}
                  </pre>
                </div>

                <div className="bg-slate-950 p-3 rounded">
                  <div className="text-xs text-cyan-300 mb-2">PowerShell - Monitorear réplica:</div>
                  <pre className="text-xs text-green-300 overflow-x-auto whitespace-pre">
{`# Script: Check-ReplicationHealth.ps1
$vms = Get-VM | Where-Object {$_.ReplicationState -ne "Disabled"}
foreach ($vm in $vms) {
    $health = Measure-VMReplication -VMName $vm.Name
    if ($health.Health -ne "Normal") {
        Write-Warning "Réplica de $($vm.Name) en estado: $($health.Health)"
        # Enviar alerta por email
    }
}`}
                  </pre>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-900 to-emerald-900 p-4 rounded-lg">
                <h3 className="font-bold mb-2">Próximos Pasos Recomendados</h3>
                <div className="text-sm space-y-1">
                  <div>1. Implementar red VLAN segmentada (2-4 horas)</div>
                  <div>2. Configurar réplica Hyper-V bidireccional (1-2 días)</div>
                  <div>3. Adquirir e implementar NAS para backup offsite (1 semana)</div>
                  <div>4. Programar tareas automáticas de backup de datos (2 horas)</div>
                  <div>5. Realizar primera prueba de restauración completa</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BackupProtocol;